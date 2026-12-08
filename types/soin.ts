export type Soin = {
  id: string;
  slug: string;
  nom: string;
  description_courte: string;
  description: string | null;
  duree_minutes: number;
  prix: number;
  image_url: string | null;
  video_url: string | null;
  categorie_id: string | null;
  benefices: string[] | null;
  ordre: number;
  actif: boolean;
  categories?: { nom: string } | null;

};