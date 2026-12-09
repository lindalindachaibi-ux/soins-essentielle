"use client";

import { useEffect, useRef, useState } from "react";
import type { Formule } from "@/types/formule";
import {
  estSoinInclus,
  NOMBRE_SOINS_A_CHOISIR,
  NOMBRE_SOINS_INCLUS,
} from "@/lib/formule-soins";

// Teintes de repli dans la palette de la marque quand un soin n'a pas d'image.
const TEINTES = ["#b08d4f", "#6b705c", "#c9a96e", "#3f4535", "#9b8064", "#8a9275"];

const PRIX_FORMULE = 250;
const PRIX_INITIAL = 270;

const champ =
  "w-full rounded-[3px] border border-(--ligne) bg-(--ivoire) px-4 py-3 text-base outline-none transition-colors focus:border-(--dore)";

const boutonPlein =
  "rounded-full bg-[#1a1a17] px-7 py-3 text-sm font-medium text-(--ivoire) transition-colors hover:bg-(--or-vieilli) disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#1a1a17]";

const boutonContour =
  "rounded-full border border-(--ligne) px-7 py-3 text-sm font-medium text-(--noir) transition-colors hover:border-(--or-vieilli) disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-(--ligne)";

// Bouton principal : doré, pour attirer l'œil sur la formule phare
const boutonPhare =
  "rounded-full bg-linear-to-r from-(--dore) to-(--or-vieilli) px-8 py-3.5 text-sm font-semibold text-[#1a1a17] shadow-[0_12px_28px_rgba(176,141,79,0.32)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 motion-reduce:transition-none motion-reduce:hover:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:hover:brightness-100";

type Etat = "repos" | "envoi" | "envoye" | "erreur";

function Etoile({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 1.5l2.6 6.9 7.4.5-5.7 4.7 1.9 7.2L12 16.9 5.8 20.8l1.9-7.2L2 8.9l7.4-.5L12 1.5z" />
    </svg>
  );
}

function Plus() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
}

function Coche() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

export default function FormuleEssentielle({ f }: { f: Formule }) {
  const max = NOMBRE_SOINS_A_CHOISIR;
  const soinsInclus = f.soins.filter(estSoinInclus);
  const soinsAuChoix = f.soins.filter((soin) => !estSoinInclus(soin));

  const [choisis, setChoisis] = useState<string[]>([]);
  const [ouvert, setOuvert] = useState(false);
  const [etat, setEtat] = useState<Etat>("repos");
  const [erreur, setErreur] = useState("");
  const [reference, setReference] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Ouvre / ferme la fenêtre native (gère le focus et la touche Échap)
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (ouvert && !d.open) d.showModal();
    if (!ouvert && d.open) d.close();
  }, [ouvert]);

  // Formule mal configurée : pas assez de soins pour en choisir `max`
  if (soinsInclus.length !== NOMBRE_SOINS_INCLUS || soinsAuChoix.length < max) return null;

  const restants = max - choisis.length;
  const complet = restants === 0;
  const prix = PRIX_FORMULE;
  const prixNormal = PRIX_INITIAL;
  const parSoin = prix / (max + NOMBRE_SOINS_INCLUS);
  const economie = prixNormal - prix;
  const pct = economie ? Math.round((economie / prixNormal) * 100) : null;
  const recapChoisis = choisis
    .map((slug) => f.soins.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const aide =
    choisis.length === 0
      ? "Choisissez un soin parmi les massages et la réflexologie."
      : complet
        ? "Votre formule de 3 soins est prête : hijama, cure détox et votre soin au choix."
        : `Encore ${restants} soin${restants > 1 ? "s" : ""} à choisir.`;

  function basculer(slug: string) {
    setChoisis((cur) =>
      cur.includes(slug) ? cur.filter((x) => x !== slug) : cur.length < max ? [...cur, slug] : cur
    );
  }

  function fermer() {
    setOuvert(false);
    if (etat === "envoye") {
      setChoisis([]);
      setEtat("repos");
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!complet || etat === "envoi") return;

    const form = e.currentTarget;
    const d = new FormData(form);
    setErreur("");
    setEtat("envoi");

    try {
      const res = await fetch("/api/formules/reserver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formule_slug: f.slug,
          soins: choisis,
          nom_complet: d.get("nom_complet"),
          telephone: d.get("telephone"),
          email: d.get("email"),
          notes: d.get("notes"),
          website: d.get("website"),
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setErreur(data.error ?? "Une erreur est survenue. Réessayez.");
        setEtat("erreur");
        return;
      }

      setReference(data.reference ?? "");
      form.reset();
      setEtat("envoye");
    } catch {
      setErreur("Connexion impossible. Vérifiez votre réseau et réessayez.");
      setEtat("erreur");
    }
  }

  return (
    <section
      id="formule-essentielle"
      aria-labelledby="formule-essentielle-titre"
      className="relative isolate overflow-hidden rounded-[1.75rem] border border-(--dore)/70 bg-linear-to-br from-(--ivoire) via-(--beige) to-(--sable) p-6 shadow-[0_28px_80px_rgba(63,69,53,0.13)] ring-1 ring-white/60 md:rounded-4xl md:p-10"
    >
      {/* Halo doré discret derrière le prix */}
      <span
        aria-hidden="true"
        className="halo-doux pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-(--dore)/35 blur-3xl"
      />

      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-(--dore)/35 bg-(--olive-profond) px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-(--dore) shadow-sm">
            <Etoile />
            Formule phare
          </p>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-(--or-vieilli)">
            Formule Essenti’Elle
          </p>
          <h3 id="formule-essentielle-titre" className="max-w-[17ch] text-4xl leading-[1.08] text-(--olive-profond) md:text-5xl">
            Composez votre formule
          </h3>
          <p className="mt-4 max-w-[48ch] text-[15px] leading-7 text-(--gris)">
            Choisissez un massage ou une réflexologie. La hijama et la cure détox sont incluses.
          </p>
        </div>

        {/* Le pack et son prix */}
        <div className="relative overflow-hidden rounded-2xl border border-(--dore)/60 bg-(--olive-profond) px-7 py-6 text-(--ivoire) shadow-[0_20px_44px_rgba(63,69,53,0.27)] ring-1 ring-white/15">
          <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-(--dore)/15 blur-2xl" />
          <p className="relative text-[11px] font-medium uppercase tracking-[0.18em] text-(--dore)">
            {max} soin{max > 1 ? "s" : ""} au choix · {NOMBRE_SOINS_INCLUS} inclus
          </p>
          {economie && (
            <p className="relative mt-3 flex items-baseline gap-2.5">
              <span className="text-xs text-(--ivoire)/75">au lieu de</span>
              <s className="font-(family-name:--font-titre) text-3xl font-medium text-(--ivoire)/65 decoration-red-500 decoration-2">
                {prixNormal} DT
              </s>
            </p>
          )}
          <p className="prix-nouveau relative mt-1 font-(family-name:--font-titre) text-7xl font-semibold leading-none tracking-tight text-(--dore)">
            {prix}
            <span className="ml-1 text-2xl text-(--ivoire)/80">DT</span>
          </p>
          {economie && (
            <p className="relative mt-4 inline-flex items-center rounded-full border border-(--dore)/35 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-(--ivoire)">
              {pct ? `−${pct} % · ` : ""}Vous économisez {economie} DT
            </p>
          )}
          {max + NOMBRE_SOINS_INCLUS > 1 && (
            <p className="relative mt-3 text-xs text-(--ivoire)/70">
              soit {Number.isInteger(parSoin) ? parSoin : parSoin.toFixed(1)} DT le soin
            </p>
          )}
        </div>
      </div>

      <div className="mt-8">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-(--olive-profond)">
          Déjà inclus dans votre formule
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {soinsInclus.map((soin) => (
            <li
              key={soin.slug}
              className="flex items-center gap-3 rounded-xl border border-(--dore)/50 bg-(--ivoire)/80 p-3"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-(--sable)">
                {soin.image_url && (
                  <img
                    src={soin.image_url}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-(--olive-profond)">{soin.nom}</p>
                <p className="text-xs text-(--gris)">Compris dans le forfait</p>
              </div>
              <span className="rounded-full bg-(--olive-profond) px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-(--dore)">
                Inclus
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mb-3 mt-8 text-[11px] font-medium uppercase tracking-[0.18em] text-(--olive-profond)">
        Choisissez votre soin
      </p>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-3 md:gap-4">
        {soinsAuChoix.map((s, i) => {
          const on = choisis.includes(s.slug);
          const bloque = complet && !on;

          return (
            <li key={s.slug}>
              <button
                type="button"
                aria-pressed={on}
                disabled={bloque}
                onClick={() => basculer(s.slug)}
                style={{ backgroundColor: TEINTES[i % TEINTES.length] }}
                className={`group relative block aspect-3/4 w-full overflow-hidden rounded-2xl text-left text-white transition duration-300 motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-45 ${
                  on
                    ? "-translate-y-1 shadow-[0_16px_34px_rgba(63,69,53,0.28)] ring-2 ring-(--dore) ring-offset-2 ring-offset-(--beige)"
                    : "shadow-[0_8px_20px_rgba(63,69,53,0.1)] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(63,69,53,0.18)]"
                }`}
              >
                {s.image_url && (
                  <img
                    src={s.image_url}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 motion-reduce:transition-none group-hover:scale-105 group-disabled:grayscale"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent"
                />

                <span
                  aria-hidden="true"
                  className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 shadow-md backdrop-blur-sm transition duration-200 motion-reduce:transition-none ${
                    on ? "scale-110 bg-(--dore) text-[#1a1a17]" : "bg-black/35 text-white"
                  }`}
                >
                  {on ? <Coche /> : <Plus />}
                </span>

                <span className="absolute inset-x-3.5 bottom-3.5">
                  <span className="block font-(family-name:--font-titre) text-xl font-semibold leading-tight [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]">
                    {s.nom}
                  </span>
                  {s.duree_minutes && (
                    <span className="mt-1 block text-xs text-white/85">{s.duree_minutes} min</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-5 border-t border-(--dore)/45 pt-6">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-(--gris)">Votre sélection</p>
          <p className="mt-1 font-(family-name:--font-titre) text-3xl font-semibold leading-tight text-(--olive-profond)">
            {choisis.length}/{max} soin{max > 1 ? "s" : ""} au choix ·{" "}
            {economie && (
              <s className="mr-2 text-xl font-medium text-(--gris)/70 decoration-red-500 decoration-2">
                {prixNormal} DT
              </s>
            )}
            <span className="text-(--or-vieilli)">{prix} DT</span>
          </p>
          <p className="mt-1 text-xs text-(--gris)">
            Inclus : hijama et cure détox
          </p>
          <div className="mt-2 flex gap-1.5" aria-hidden="true">
            {Array.from({ length: max }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-8 rounded-full transition-colors duration-300 ${
                  i < choisis.length ? "bg-linear-to-r from-(--dore) to-(--or-vieilli)" : "bg-(--ligne)"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => setChoisis([])} disabled={choisis.length === 0} className={boutonContour}>
            Vider
          </button>
          <button type="button" onClick={() => setOuvert(true)} disabled={!complet} className={boutonPhare}>
            Réserver cette formule
          </button>
        </div>

        <p
          aria-live="polite"
          className={`basis-full text-sm ${complet ? "font-medium text-(--olive-profond)" : "text-(--gris)"}`}
        >
          {aide}
        </p>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="formule-essentielle-resa"
        onClose={fermer}
        onClick={(e) => e.target === e.currentTarget && fermer()}
        className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(34rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl border border-(--dore) bg-(--beige) p-0 text-(--noir) shadow-[0_30px_80px_rgba(26,26,23,0.35)] backdrop:bg-black/55 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 md:p-8">
          {etat === "envoye" ? (
            <div role="status" className="confirmation-carte text-center">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="confirmation-etoile mx-auto mb-5 h-16 w-16 text-[#FACC15]"
                fill="currentColor"
              >
                <path d="M12 1.5l2.6 6.9 7.4.5-5.7 4.7 1.9 7.2L12 16.9 5.8 20.8l1.9-7.2L2 8.9l7.4-.5L12 1.5z" />
              </svg>
              <h3 id="formule-essentielle-resa" className="mb-3 text-[28px] leading-tight">
                Merci, votre demande est envoyée
              </h3>
              <p className="mx-auto mb-6 max-w-[40ch] text-base text-(--gris)">
                Nous vous rappellerons très bientôt pour fixer vos trois soins.
                {reference && (
                  <>
                    {" "}
                    Votre référence : <strong className="font-medium text-(--noir)">{reference}</strong>.
                  </>
                )}
              </p>
              <button type="button" onClick={fermer} className={boutonPlein}>
                Fermer
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5">
              <div>
                <h3 id="formule-essentielle-resa" className="mb-3 text-[28px] leading-tight">
                  Finaliser votre réservation
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {soinsInclus.map((s) => (
                    <li
                      key={s.slug}
                      className="rounded-full border border-(--dore)/60 bg-(--olive-profond) px-3 py-1 text-xs text-(--ivoire)"
                    >
                      Inclus · {s.nom}
                    </li>
                  ))}
                  {recapChoisis.map((s) => (
                    <li
                      key={s.slug}
                      className="rounded-full border border-(--dore)/60 bg-(--ivoire) px-3 py-1 text-xs text-(--gris)"
                    >
                      {s.nom}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm font-medium text-(--or-vieilli)">
                  {f.nom} · {prix} DT
                </p>
              </div>

              <label>
                <span className="mb-1 block text-sm">Nom complet</span>
                <input name="nom_complet" required minLength={2} maxLength={100} autoComplete="name" className={champ} />
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="mb-1 block text-sm">Téléphone</span>
                  <input name="telephone" type="tel" required autoComplete="tel" className={champ} />
                </label>
                <label>
                  <span className="mb-1 block text-sm">Email</span>
                  <input name="email" type="email" required autoComplete="email" className={champ} />
                </label>
              </div>
              <label>
                <span className="mb-1 block text-sm">Message (facultatif)</span>
                <textarea name="notes" rows={3} maxLength={500} className={champ} />
              </label>

              {/* Champ piège anti-robots : une vraie personne ne le remplit jamais */}
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-px w-px opacity-0"
              />

              {etat === "erreur" && (
                <p role="alert" className="text-sm text-red-700">
                  {erreur}
                </p>
              )}

              <div className="flex flex-wrap justify-end gap-3">
                <button type="button" onClick={fermer} className={boutonContour}>
                  Annuler
                </button>
                <button type="submit" disabled={etat === "envoi"} className={boutonPhare}>
                  {etat === "envoi" ? "Envoi…" : "Envoyer ma demande"}
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </section>
  );
}