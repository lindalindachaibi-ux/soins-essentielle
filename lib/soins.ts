import { supabase } from "@/lib/supabase/client";
import type { Soin } from "@/types/soin";

export async function getSoins(): Promise<Soin[]> {
  const [soinsRes, catsRes] = await Promise.all([
    supabase
      .from("soins")
      .select("*")
      .eq("actif", true)
      .order("ordre", { ascending: true }),
    supabase.from("categories").select("id, nom"),
  ]);

  if (soinsRes.error) {
    console.error("getSoins:", soinsRes.error.message);
    return [];
  }

  const noms = new Map(
    (catsRes.data ?? []).map((c) => [c.id as string, c.nom as string])
  );

  return (soinsRes.data ?? []).map((s) => {
    const nom = s.categorie_id ? noms.get(s.categorie_id) : undefined;
    return { ...s, categories: nom ? { nom } : null };
  });
}

export async function getSoinBySlug(slug: string): Promise<Soin | null> {
  const { data, error } = await supabase
    .from("soins")
    .select("*")
    .eq("slug", slug)
    .eq("actif", true)
    .maybeSingle();

  if (error) {
    console.error("getSoinBySlug:", error.message);
    return null;
  }
  return data;
}