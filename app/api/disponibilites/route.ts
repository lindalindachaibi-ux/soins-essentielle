import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const date = new URL(req.url).searchParams.get("date");
  if (!date) return NextResponse.json({ occupees: [] });

  const { data } = await supabaseServer
    .from("reservations")
    .select("heure_rdv")
    .eq("date_rdv", date)
    .neq("statut", "annulee");

  const occupees = (data ?? []).map((r) => String(r.heure_rdv).slice(0, 5));
  return NextResponse.json({ occupees });
}