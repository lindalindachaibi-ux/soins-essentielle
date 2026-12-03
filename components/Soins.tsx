import { Parallax, ParallaxImage } from "./Parallax";

// À ajuster : durées et descriptions (la charte donne 60 min pour le lymphatique et 75 min pour le Kobido).
const SOINS = [
  {
    nom: "Drainage lymphatique",
    duree: "60 min",
    texte: "Un massage doux et rythmé qui relance la circulation et soulage les jambes lourdes.",
    img: "/images/soin-drainage.jpg",
    decalage: 0,
  },
  {
    nom: "Massage anti-cellulite",
    duree: "60 min",
    texte: "Des manœuvres plus profondes pour affiner, lisser et raffermir la peau.",
    img: "/images/soin-anticellulite.jpg",
    decalage: 40,
  },
  {
    nom: "Kobido",
    duree: "60 min ",
    texte: "Le massage japonais du visage : traits reposés, peau lumineuse, tensions relâchées.",
    img: "/images/soin-kobido.jpg",
    decalage: 0,
  },
];

export default function Soins() {
  return (
    <section id="soins" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-4 text-4xl md:text-[40px]">Nos soins signature</h2>
        <p className="mb-16 max-w-[56ch] text-base text-(--gris)">
          Trois soins, une même attention : prendre le temps.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {SOINS.map((s) => (
            <Parallax key={s.nom} speed={s.decalage}>
              <article className="group overflow-hidden rounded-[3px] border border-(--ligne) bg-(--ivoire) transition-colors duration-500 hover:border-(--dore)">
                <ParallaxImage src={s.img} className="aspect-4/5" range={6} />
                <div className="p-6">
                  <h3 className="mb-1 text-[26px]">{s.nom}</h3>
                  <p className="mb-3 text-sm text-(--gris)">{s.duree}</p>
                  <p className="mb-6 text-base">{s.texte}</p>
                  <a
                    href="#reservation"
                    className="inline-block rounded-[3px] border border-(--dore) px-5 py-2 text-sm font-medium transition-colors hover:border-(--or-vieilli)"
                  >
                    Découvrir
                  </a>
                </div>
              </article>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}
