import type { Soin } from "@/types/soin";

export type Categorie = {
  id: string;
  slug: string;
  nom: string;
  description: string | null;
  ordre: number;
  actif: boolean;
};

export type CategorieAvecSoins = Categorie & { soins: Soin[] };