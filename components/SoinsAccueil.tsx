import Link from "next/link";
import { Parallax } from "./Parallax";
import { getSoins } from "@/lib/soins";
import type { Soin } from "@/types/soin";

const DECALAGES = [0, 0, 40];

// Soins affichés sur l'accueil, dans cet ordre
const SLUGS_ACCUEIL = [
 
  "massage-relaxant-bien-etre",
   "massage-visage-kobido",
  "reflexologie",
];

function CarteSoin({ s, categorie }: { s: Soin; categorie?: string }) {
  const aVideo = Boolean(s.video_url);

  return (
    <article className="group h-full overflow-hidden rounded-xl border border-(--ligne) bg-(--ivoire) shadow-[0_8px_30px_rgba(63,69,53,0.06)] transition duration-500 hover:-translate-y-1 hover:border-(--dore) hover:shadow-[0_18px_40px_rgba(63,69,53,0.12)]">
      {aVideo ? (
        <div
          className="soin-media-carousel relative aspect-4/5 overflow-hidden bg-(--sable)"
          role="region"
          aria-label={`Photos et vidéo du soin ${s.nom}`}
          aria-roledescription="carrousel"
        >
          <div className="soin-media-track flex h-full w-[200%]">
            <div
              className="relative h-full w-1/2 shrink-0 overflow-hidden"
              role="group"
              aria-roledescription="diapositive"
              aria-label="1 sur 2 : photo"
            >
              {s.image_url && (
                <img
                  src={s.image_url}
                  alt={`Présentation du soin ${s.nom}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-black/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                Photo
              </span>
            </div>

            <div
              className="relative h-full w-1/2 shrink-0 overflow-hidden"
              role="group"
              aria-roledescription="diapositive"
              aria-label="2 sur 2 : vidéo"
            >
              <video
                className="absolute inset-0 h-full w-full object-cover"
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={s.image_url ?? undefined}
                aria-label={`Vidéo de présentation : ${s.nom}`}
              >
                <source src={s.video_url!} type="video/mp4" />
                Votre navigateur ne prend pas en charge la lecture vidéo.
              </video>
              <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/60 bg-black/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                Vidéo
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative aspect-4/5 overflow-hidden bg-(--sable)">
          {s.image_url && (
            <img
              src={s.image_url}
              alt={`Présentation du soin ${s.nom}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </div>
      )}

      <div className="flex h-full flex-col p-6 md:p-7">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-(--or-vieilli)">
            Essenti’Elle
          </span>
          <div className="flex items-center gap-2">
            {s.duree_minutes && (
              <span className="rounded-full bg-(--beige) px-3 py-1 text-xs text-(--gris)">
                {s.duree_minutes} min
              </span>
            )}
            <span className="rounded-full bg-(--olive-profond) px-3 py-1 text-xs font-medium text-(--ivoire)">
              {Number(s.prix)} DT
            </span>
          </div>
        </div>

        <h3 className="mb-2 text-[26px]">{s.nom}</h3>
        <p className="mb-7 flex-1 text-[15px] leading-7 text-(--gris)">
          {s.description_courte}
        </p>

        <div className="flex items-center justify-between gap-3">
          <Link
            href={`/reservation/${s.slug}`}
            className="inline-flex w-fit items-center gap-3 border-b border-(--dore) pb-1 text-sm font-medium text-(--olive-profond) transition-colors hover:border-(--or-vieilli) hover:text-(--or-vieilli)"
          >
            Réserver ce soin
            <span aria-hidden="true">↗</span>
          </Link>

          {categorie && (
            <span className="rounded-full bg-(--beige) px-3 py-1 text-xs text-(--gris)">
              {categorie}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default async function SoinsAccueil() {
  const tous = await getSoins();
  const soins = SLUGS_ACCUEIL
    .map((slug) => tous.find((s) => s.slug === slug))
    .filter((s): s is Soin => Boolean(s));

  return (
    <section id="soins" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center md:mb-16">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-(--or-vieilli)">
            Le rituel du bien-être
          </p>
          <h2 className="mb-4 text-4xl md:text-[40px]">Nos soins signature</h2>
          <p className="mx-auto max-w-[56ch] text-base text-(--gris)">
            Trois soins, une même attention : prendre le temps.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {soins.map((s, i) => (
            <Parallax key={s.slug} speed={DECALAGES[i] ?? 0}>
              <CarteSoin s={s} categorie={s.categories?.nom} />
            </Parallax>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/soins"
            className="inline-flex items-center gap-3 rounded-[3px] bg-(--olive) px-8 py-3 text-sm font-medium text-(--ivoire) transition-colors hover:bg-(--olive-profond)"
          >
            Voir tous les soins
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}