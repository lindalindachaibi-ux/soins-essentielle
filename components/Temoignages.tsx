// ⚠️ Remplace ces 2 avis par de vrais avis de tes clientes (par ex. depuis Google Maps).
const AVIS = [
  {
    nom: "Chayma",
   
    texte:
      "Service professionnel, sérieux et de qualité. Je recommande vivement, aussi bien pour l’accueil que pour le professionnalisme. Une adresse fiable à laquelle je n’hésiterai pas à faire appel de nouveau.",
    note: 5,
  },
  {
    nom: "Biet Virginie",
    
    texte:
      "Linda est très professionnelle, agréable et de bons conseils. L’institut est propre et joliment décoré. 👍",
    note: 5,
  },
];

const URL_AVIS_GOOGLE = "https://maps.app.goo.gl/R48r2qQAXhnRj8736";

function Etoiles({ note }: { note: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${note} étoiles sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`h-5 w-5 ${i < note ? "text-[#FACC15]" : "text-(--ligne)"}`}
          fill="currentColor"
        >
          <path d="M12 1.5l2.6 6.9 7.4.5-5.7 4.7 1.9 7.2L12 16.9 5.8 20.8l1.9-7.2L2 8.9l7.4-.5L12 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Temoignages() {
  return (
    <section id="temoignages" className="relative overflow-hidden bg-(--beige) py-12 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 select-none text-[220px] leading-none text-(--dore)/20"
      >
        “
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-(--or-vieilli)">
            Témoignages
          </p>
          <h2 className="mb-4 text-4xl md:text-[40px]">Elles nous font confiance</h2>
          <p className="mx-auto max-w-[56ch] text-base text-(--gris)">
            Quelques mots de celles qui ont pris un moment pour elles chez Essenti’Elle.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-7 md:grid-cols-2">
          {AVIS.map((a, i) => (
            <figure
              key={i}
              className="flex h-full flex-col rounded-xl border border-(--ligne) bg-(--ivoire) p-8 shadow-[0_8px_30px_rgba(63,69,53,0.06)] transition duration-500 hover:-translate-y-1 hover:border-(--dore) hover:shadow-[0_18px_40px_rgba(63,69,53,0.12)]"
            >
              <Etoiles note={a.note} />

              <blockquote className="my-5 flex-1 text-[17px] leading-8 text-(--olive-profond)">
                « {a.texte} »
              </blockquote>

              <figcaption className="flex items-center gap-4 border-t border-(--ligne) pt-5">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-(--olive-profond) text-sm font-medium text-(--ivoire)"
                >
                  {a.nom.charAt(0)}
                </span>
                <span>
                  <span className="block text-[15px] font-medium">{a.nom}</span>
                  
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={URL_AVIS_GOOGLE}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-(--dore) pb-1 text-sm font-medium text-(--olive-profond) transition-colors hover:border-(--or-vieilli) hover:text-(--or-vieilli)"
          >
            Voir tous les avis sur Google ↗
          </a>
        </div>
      </div>
    </section>
  );
}