import { supabase } from "@/lib/supabase/client";
import type { CategorieAvecSoins } from "@/types/categorie";

export async function getCategoriesAvecSoins(): Promise<CategorieAvecSoins[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*, soins(*)")
    .eq("actif", true)
    .eq("soins.actif", true)
    .order("ordre", { ascending: true })
    .order("ordre", { referencedTable: "soins", ascending: true });

  if (error) {
    console.error("getCategoriesAvecSoins:", error.message);
    return [];
  }

  // On n'affiche pas les catégories vides
  return ((data ?? []) as CategorieAvecSoins[]).filter((c) => c.soins.length > 0);
}