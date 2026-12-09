import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import {
  estSoinInclus,
  NOMBRE_SOINS_A_CHOISIR,
  NOMBRE_SOINS_INCLUS,
} from "@/lib/formule-soins";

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

  // 1) Le prix de la formule vient de la base, jamais du navigateur.
  const { data: formule } = await supabaseServer
    .from("formules")
    .select("id, nom, prix")
    .eq("slug", formuleSlug)
    .eq("actif", true)
    .maybeSingle();

  if (!formule) {
    return NextResponse.json({ error: "Cette formule n'est plus disponible." }, { status: 404 });
  }
  if (slugs.length !== NOMBRE_SOINS_A_CHOISIR) {
    return NextResponse.json(
      {
        error: `Choisissez exactement ${NOMBRE_SOINS_A_CHOISIR} soin au choix. La hijama et la cure détox sont incluses.`,
      },
      { status: 400 }
    );
  }

  // 2) Les soins choisis doivent être autorisés; les deux soins inclus sont ajoutés automatiquement.
  const { data: liens, error: errLiensFormule } = await supabaseServer
    .from("formule_soins")
    .select("soin_id")
    .eq("formule_id", formule.id);

  if (errLiensFormule) {
    console.error("POST /api/formules/reserver (formule_soins):", errLiensFormule.message);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }

  const soinIds = [...new Set((liens ?? []).map((l) => l.soin_id as string))];
  if (soinIds.length === 0) {
    console.error(`POST /api/formules/reserver: aucun soin n'est associé à ${formuleSlug}.`);
    return NextResponse.json({ error: "Cette formule est temporairement indisponible." }, { status: 500 });
  }

  const { data: services, error: errServices } = await supabaseServer
    .from("soins")
    .select("id, slug, nom")
    .in("id", soinIds)
    .eq("actif", true);

  if (errServices) {
    console.error("POST /api/formules/reserver (soins):", errServices.message);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }

  const soinsDisponibles = services ?? [];
  const soinsInclus = soinsDisponibles.filter(estSoinInclus);
  if (soinsInclus.length !== NOMBRE_SOINS_INCLUS) {
    console.error(
      `POST /api/formules/reserver: formule ${formuleSlug} doit avoir ${NOMBRE_SOINS_INCLUS} soins inclus actifs.`
    );
    return NextResponse.json({ error: "Cette formule est temporairement indisponible." }, { status: 500 });
  }

  const options = soinsDisponibles.filter((soin) => !estSoinInclus(soin));
  const soinsChoisis = options.filter((soin) => slugs.includes(soin.slug));

  if (soinsChoisis.length !== slugs.length) {
    return NextResponse.json(
      { error: "Un des soins choisis n'est pas disponible dans cette formule." },
      { status: 400 }
    );
  }
  const soins = [...soinsInclus, ...soinsChoisis];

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
      nb_seances: NOMBRE_SOINS_A_CHOISIR + NOMBRE_SOINS_INCLUS,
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
          formule: {
            nom: formule.nom,
            prix: Number(formule.prix),
            nb_seances: NOMBRE_SOINS_A_CHOISIR + NOMBRE_SOINS_INCLUS,
          },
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