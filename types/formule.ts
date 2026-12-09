export type SoinEligible = {
  slug: string;
  nom: string;
  image_url: string | null;
  duree_minutes: number | null;
};

export type Formule = {
  id: string;
  slug: string;
  nom: string;
  description: string | null;
  nb_seances: number;
  prix: number;
  prix_normal: number | null;
  economie: number | null; // calculée : prix_normal - prix
  mise_en_avant: boolean;
  ordre: number;
  soins: SoinEligible[];
};