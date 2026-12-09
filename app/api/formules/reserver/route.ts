import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TEL = /^\+?[\d\s().-]{8,20}$/;

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "Requête invalide." }, { status: 400 });

  // Piège anti-robots : une vraie personne ne remplit jamais ce champ caché.
  if (b.website) return NextResponse.json({ ok: true }, { status: 201 });

  const formuleSlug = String(b.formule_slug ?? "").trim();
  const slugs: string[] = Array.isArray(b.soins) ? b.soins.map(String) : [];
  const nom = String(b.nom_complet ?? "").trim();
  const telephone = String(b.telephone ?? "").trim();
  const email = String(b.email ?? "").trim().toLowerCase();
  const notes = String(b.notes ?? "").trim().slice(0, 500) || null;

  if (nom.length < 2 || nom.length > 100) {
    return NextResponse.json({ error: "Indiquez votre nom complet." }, { status: 400 });
  }
  if (!TEL.test(telephone)) {
    return NextResponse.json({ error: "Indiquez un numéro de téléphone valide." }, { status: 400 });
  }
  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: "Indiquez une adresse email valide." }, { status: 400 });
  }
  if (!formuleSlug || slugs.length > 20 || new Set(slugs).size !== slugs.length) {
    return NextResponse.json({ error: "Sélection invalide." }, { status: 400 });
  }

  // 1) La formule : prix et nombre de séances viennent de la base, jamais du navigateur.
  const { data: formule } = await supabaseServer
    .from("formules")
    .select("id, nom, nb_seances, prix")
    .eq("slug", formuleSlug)
    .eq("actif", true)
    .maybeSingle();

  if (!formule) {
    return NextResponse.json({ error: "Cette formule n'est plus disponible." }, { status: 404 });
  }
  if (slugs.length !== formule.nb_seances) {
    return NextResponse.json(
      { error: `Choisissez exactement ${formule.nb_seances} soins.` },
      { status: 400 }
    );
  }

  // 2) Les soins doivent exister, être actifs et appartenir à la formule.
  const [liensRes, soinsRes] = await Promise.all([
    supabaseServer.from("formule_soins").select("soin_id").eq("formule_id", formule.id),
    supabaseServer.from("soins").select("id, slug, nom").in("slug", slugs).eq("actif", true),
  ]);

  const autorises = new Set((liensRes.data ?? []).map((l) => l.soin_id as string));
  const soins = soinsRes.data ?? [];

  if (soins.length !== slugs.length || soins.some((s) => !autorises.has(s.id as string))) {
    return NextResponse.json(
      { error: "Un des soins choisis n'est pas disponible dans cette formule." },
      { status: 400 }
    );
  }

  // 3) Enregistrement de la demande (statut « a_rappeler »).
  const { data: resa, error } = await supabaseServer
    .from("formule_reservations")
    .insert({
      formule_id: formule.id,
      nom_complet: nom,
      telephone,
      email,
      notes,
      prix: formule.prix,
      nb_seances: formule.nb_seances,
    })
    .select("id, created_at")
    .single();

  if (error || !resa) {
    console.error("POST /api/formules/reserver:", error?.message);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }

  const { error: errLiens } = await supabaseServer
    .from("formule_reservation_soins")
    .insert(soins.map((s) => ({ reservation_id: resa.id, soin_id: s.id })));

  if (errLiens) {
    console.error("POST /api/formules/reserver (soins):", errLiens.message);
    await supabaseServer.from("formule_reservations").delete().eq("id", resa.id); // jamais de demande à moitié enregistrée
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }

  const reference = String(resa.id).slice(0, 8).toUpperCase();

  // 4) Webhook n8n (optionnel) : email à la cliente + notification à l'institut.
  //    Un échec ici ne doit pas faire échouer la demande, déjà enregistrée.
  const webhook = process.env.N8N_FORMULE_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.N8N_WEBHOOK_SECRET
            ? { "x-webhook-secret": process.env.N8N_WEBHOOK_SECRET }
            : {}),
        },
        body: JSON.stringify({
          reservation_id: resa.id,
          reference,
          created_at: resa.created_at,
          formule: { nom: formule.nom, prix: Number(formule.prix), nb_seances: formule.nb_seances },
          client: { nom_complet: nom, telephone, email, notes },
          soins: soins.map((s) => ({
            slug: s.slug,
            nom: s.nom,
          })),
        }),
        signal: AbortSignal.timeout(8000),
      });
    } catch (e) {
      console.error("Webhook n8n:", e);
    }
  }

  return NextResponse.json({ ok: true, reference }, { status: 201 });
}