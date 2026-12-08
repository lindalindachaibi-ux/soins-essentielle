import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { HEURES } from "@/lib/horaires";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "Requête invalide." }, { status: 400 });

  const { soin_slug, nom_complet, telephone, email, date_rdv, heure_rdv } = b;

  if (!soin_slug || !nom_complet || !telephone || !email || !date_rdv || !heure_rdv) {
    return NextResponse.json({ error: "Tous les champs sont obligatoires." }, { status: 400 });
  }
  if (!HEURES.includes(heure_rdv)) {
    return NextResponse.json({ error: "Horaire invalide." }, { status: 400 });
  }
  if (new Date(date_rdv) < new Date(new Date().toDateString())) {
    return NextResponse.json({ error: "La date est passée." }, { status: 400 });
  }

  const { data: soin } = await supabaseServer
    .from("soins")
    .select("id")
    .eq("slug", soin_slug)
    .eq("actif", true)
    .maybeSingle();

  if (!soin) return NextResponse.json({ error: "Soin introuvable." }, { status: 404 });

  const { data, error } = await supabaseServer
    .from("reservations")
    .insert({
      soin_id: soin.id,
      nom_complet: String(nom_complet).trim(),
      telephone: String(telephone).trim(),
      email: String(email).trim().toLowerCase(),
      date_rdv,
      heure_rdv,
    })
    .select("id, token")
    .single();

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ error: "Ce créneau vient d'être réservé. Choisissez-en un autre." }, { status: 409 });
    }
    console.error("POST /api/reservations:", error.message);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }

  // TODO : appeler le webhook n8n (email client + notification admin / WhatsApp)

  return NextResponse.json({ ok: true, id: data.id }, { status: 201 });
}