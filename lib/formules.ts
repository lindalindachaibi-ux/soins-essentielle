import { supabase } from "@/lib/supabase/client";
import type { Formule } from "@/types/formule";

export async function getFormules(): Promise<Formule[]> {
  const [formulesRes, liensRes, soinsRes] = await Promise.all([
    supabase
      .from("formules")
      .select("*")
      .eq("actif", true)
      .order("ordre", { ascending: true }),
    supabase.from("formule_soins").select("formule_id, soin_id"),
    supabase
      .from("soins")
      .select("id, slug, nom, image_url, duree_minutes")
      .eq("actif", true)
      .order("ordre", { ascending: true }),
  ]);

  if (formulesRes.error) {
    console.error("getFormules:", formulesRes.error.message);
    return [];
  }

  const liens = liensRes.data ?? [];
  const soins = soinsRes.data ?? [];

  return (formulesRes.data ?? []).map((f) => {
    const ids = new Set(
      liens.filter((l) => l.formule_id === f.id).map((l) => l.soin_id as string)
    );

    const prix = Number(f.prix);
    const prixNormal = f.prix_normal !== null ? Number(f.prix_normal) : null;
    const economie = prixNormal !== null && prixNormal > prix ? prixNormal - prix : null;

    return {
      id: f.id,
      slug: f.slug,
      nom: f.nom,
      description: f.description,
      nb_seances: f.nb_seances,
      prix,
      prix_normal: prixNormal,
      economie,
      mise_en_avant: f.mise_en_avant,
      ordre: f.ordre,
      soins: soins
        .filter((s) => ids.has(s.id as string))
        .map((s) => ({
          slug: s.slug as string,
          nom: s.nom as string,
          image_url: (s.image_url as string | null) ?? null,
          duree_minutes: (s.duree_minutes as number | null) ?? null,
        })),
    };
  });
}