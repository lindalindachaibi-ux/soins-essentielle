export const NOMBRE_SOINS_A_CHOISIR = 1;
export const NOMBRE_SOINS_INCLUS = 2;

export function estSoinInclus(soin: { slug: string; nom: string }): boolean {
  const texte = `${soin.slug} ${soin.nom}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  return texte.includes("hijama") || texte.includes("detox");
}
