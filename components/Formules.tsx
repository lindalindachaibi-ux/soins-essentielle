import { getFormules } from "@/lib/formules";
import type { Formule } from "@/types/formule";
import FormuleEssentielle from "@/components/FormuleEssentielle";

const NUMERO = "21623163109";

function lienWhatsApp(f: Formule) {
  const message = `Bonjour, je souhaite la formule « ${f.nom} » à ${f.prix} DT.`;
  return `https://wa.me/${NUMERO}?text=${encodeURIComponent(message)}`;
}

function Etoile({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 1.5l2.6 6.9 7.4.5-5.7 4.7 1.9 7.2L12 16.9 5.8 20.8l1.9-7.2L2 8.9l7.4-.5L12 1.5z" />
    </svg>
  );
}

function Prix({ f, grand = false }: { f: Formule; grand?: boolean }) {
  return (
    <div>
      {f.prix_normal && (
        <p className="mb-2 flex items-center gap-3">
          <span className="sr-only">Au lieu de</span>
          <s className="text-lg font-medium text-(--gris)/75 decoration-(--gris)/60">{f.prix_normal} DT</s>
          {f.economie && (
            <span className="rounded-full bg-(--olive-profond) px-3 py-1 text-[11px] font-semibold tracking-wide text-(--ivoire)">
              −{f.economie} DT
            </span>
          )}
        </p>
      )}
      <p
        className={`font-(family-name:--font-titre) font-semibold leading-none text-[#1a1a17] ${
          grand ? "text-6xl" : "text-5xl"
        }`}
      >
        {f.prix}
        <span className="ml-1 text-lg text-(--gris)">DT</span>
      </p>
    </div>
  );
}

function Bouton({ f }: { f: Formule }) {
  return (
    <a
      href={lienWhatsApp(f)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-3 rounded-full bg-[#1a1a17] px-6 py-3 text-sm font-medium text-(--ivoire) transition-colors hover:bg-(--or-vieilli)"
    >
      Choisir cette formule
      <span aria-hidden="true">→</span>
    </a>
  );
}

function Pastilles({ f, titre }: { f: Formule; titre: string }) {
  if (f.soins.length < 2) return null;
  return (
    <div>
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-(--or-vieilli)">
        {titre}
      </p>
      <ul className="flex flex-wrap gap-2">
        {f.soins.map((s) => (
          <li
            key={s.slug}
            className="rounded-full border border-(--dore)/60 bg-(--ivoire) px-3 py-1 text-xs text-(--gris)"
          >
            {s.nom}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ApercuSoins({ f }: { f: Formule }) {
  const soins = f.soins.slice(0, 3);

  if (soins.length === 0) {
    return (
      <div
        aria-hidden="true"
        className="flex h-44 items-end rounded-xl bg-linear-to-br from-(--sable) via-(--beige) to-(--dore)/45 p-5"
      >
        <span className="font-(family-name:--font-titre) text-xl text-(--olive-profond)">
          Un moment rien qu’à vous
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative grid h-44 gap-1.5 overflow-hidden rounded-xl bg-(--sable)"
      style={{ gridTemplateColumns: `repeat(${soins.length}, minmax(0, 1fr))` }}
      aria-label={`Soins proposés dans la formule ${f.nom}`}
    >
      {soins.map((soin) => (
        <div key={soin.slug} className="group relative min-w-0 overflow-hidden bg-linear-to-br from-(--sable) to-(--dore)/60">
          {soin.image_url && (
            <img
              src={soin.image_url}
              alt={`Soin ${soin.nom}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none"
            />
          )}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/70 via-black/5 to-transparent"
          />
          <span className="absolute inset-x-3 bottom-3 line-clamp-2 font-(family-name:--font-titre) text-sm leading-tight text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.4)] md:text-base">
            {soin.nom}
          </span>
        </div>
      ))}
      {f.soins.length > soins.length && (
        <span className="absolute right-3 top-3 rounded-full border border-white/40 bg-black/35 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          +{f.soins.length - soins.length} soins
        </span>
      )}
    </div>
  );
}

/* ---------- Formule signature ---------- */
function FormuleSignature({ f }: { f: Formule }) {
  return (
    <article className="grid gap-8 overflow-hidden rounded-[1.75rem] border border-(--dore)/70 bg-linear-to-br from-(--ivoire) via-(--beige) to-(--sable) p-6 shadow-[0_24px_70px_rgba(63,69,53,0.1)] md:p-10 lg:grid-cols-2 lg:items-center">
      <div className="space-y-5">
        <p className="inline-flex items-center gap-2 rounded-full bg-(--olive-profond) px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-(--dore)">
          <Etoile className="h-3.5 w-3.5" />
          Formule signature
        </p>
        <h3 className="font-(family-name:--font-titre) text-4xl text-[#1a1a17] md:text-5xl">
          {f.nom}
        </h3>
        <p className="flex items-baseline gap-3">
          <span className="font-(family-name:--font-titre) text-7xl font-semibold leading-none text-(--or-vieilli)">
            {f.nb_seances}
          </span>
          <span className="text-sm uppercase tracking-[0.16em] text-(--gris)">soins au choix</span>
        </p>
        {f.description && (
          <p className="max-w-[44ch] text-[15px] leading-7 text-(--gris)">{f.description}</p>
        )}
      </div>

      <div className="grid gap-6">
        <ApercuSoins f={f} />
        <Pastilles f={f} titre="À choisir parmi" />
        <div className="flex flex-wrap items-end justify-between gap-5 border-t border-(--dore)/50 pt-6">
          <Prix f={f} grand />
          <Bouton f={f} />
        </div>
      </div>
    </article>
  );
}

/* ---------- Formules classiques ---------- */
function FormuleCarte({ f }: { f: Formule }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-(--ligne) bg-(--ivoire) shadow-[0_12px_36px_rgba(63,69,53,0.06)] transition duration-500 hover:-translate-y-1 hover:border-(--dore) hover:shadow-[0_24px_55px_rgba(63,69,53,0.14)] motion-reduce:transition-none">
      <div className="relative p-4 pb-0">
        <ApercuSoins f={f} />
        <span className="absolute left-7 top-7 rounded-full border border-white/50 bg-black/30 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          Essenti’Elle
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-5 md:p-7">
        <p className="mb-2 flex items-baseline gap-2">
          <span className="font-(family-name:--font-titre) text-5xl font-semibold leading-none text-(--or-vieilli)">
            {f.nb_seances}
          </span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-(--gris)">
            {f.nb_seances > 1 ? "séances" : "séance"}
          </span>
        </p>

        <h3 className="mb-2 font-(family-name:--font-titre) text-2xl text-[#1a1a17]">{f.nom}</h3>
        {f.description && (
          <p className="text-[14px] leading-6 text-(--gris)">{f.description}</p>
        )}

        <div className="mt-5">
          <Pastilles f={f} titre="Soins au choix" />
        </div>

        <div className="mt-auto grid gap-5 border-t border-(--ligne) pt-6">
          <Prix f={f} />
          <Bouton f={f} />
        </div>
      </div>
    </article>
  );
}

export default async function Formules() {
  const formules = await getFormules();
  if (formules.length === 0) return null;

  const signature = formules.find((f) => f.mise_en_avant);
  const autres = formules.filter((f) => !f.mise_en_avant);

  return (
    <section id="formules" className="pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-(--or-vieilli)">
            <span aria-hidden="true" className="h-px w-8 bg-(--dore)" />
            Formules Essenti’Elle
            <span aria-hidden="true" className="h-px w-8 bg-(--dore)" />
          </p>
          <h1 className="mb-5 font-(family-name:--font-titre) text-4xl leading-[1.08] text-(--olive-profond) md:text-6xl">
            Prenez soin de vous, plus longtemps
          </h1>
          <p className="mx-auto max-w-[56ch] text-[15px] leading-7 text-(--gris) md:text-base">
            Des formules de plusieurs séances à tarif avantageux. Réglées au centre, puis
            réservées séance par séance.
          </p>
        </div>

        <div className="grid gap-7">
          {signature &&
            (signature.soins.length >= signature.nb_seances ? (
              <FormuleEssentielle f={signature} />
            ) : (
              <FormuleSignature f={signature} />
            ))}

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {autres.map((f) => (
              <FormuleCarte key={f.slug} f={f} />
            ))}
          </div>

          {/* Carte de fidélité */}
          <div className="rounded-3xl border border-(--dore)/60 bg-linear-to-r from-(--ivoire) via-white to-(--beige) px-8 py-9 text-center shadow-[0_10px_30px_rgba(63,69,53,0.05)]">
            <p className="font-(family-name:--font-titre) text-2xl text-(--olive-profond)">
              Carte de fidélité
            </p>
            <p className="mt-1 text-sm text-(--gris)">
              9 séances effectuées, la 10<sup>e</sup> offerte. Selon les conditions du centre.
            </p>

            <ol
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
              aria-label="Parcours de la carte de fidélité"
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <li
                  key={i}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-(--dore) text-xs text-(--or-vieilli)"
                >
                  {i + 1}
                </li>
              ))}
              <li className="flex h-9 items-center gap-1.5 rounded-full bg-(--dore) px-4 text-xs font-semibold text-[#1a1a17]">
                <Etoile className="h-3.5 w-3.5" />
                Offerte
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}