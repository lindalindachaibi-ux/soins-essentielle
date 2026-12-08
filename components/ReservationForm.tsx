"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HEURES } from "@/lib/horaires";

const champ =
  "w-full rounded-[3px] border border-(--ligne) bg-(--ivoire) px-4 py-3 text-base outline-none transition-colors focus:border-(--dore)";

function dateLocale(d: Date) {
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split("T")[0];
}

function dateLisible(d: string) {
  return new Date(`${d}T00:00:00`).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
} // 👈 accolade manquante

export default function ReservationForm({
  soinSlug,
  soinNom,
}: {
  soinSlug: string;
  soinNom: string;
}) {
  const [date, setDate] = useState("");
  const [heure, setHeure] = useState("");
  const [occupees, setOccupees] = useState<string[]>([]);
  const [version, setVersion] = useState(0);
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");
  const [envoye, setEnvoye] = useState(false);

  const maintenant = new Date();
  const aujourdhui = dateLocale(maintenant);
  const heureActuelle = maintenant.toTimeString().slice(0, 5);

  // Charge les heures déjà prises pour la date choisie (et recharge après une erreur 409)
  useEffect(() => {
    if (!date) return;
    let annule = false;
    fetch(`/api/disponibilites?date=${date}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => !annule && setOccupees(d.occupees ?? []))
      .catch(() => !annule && setOccupees([]));
    return () => {
      annule = true;
    };
  }, [date, version]);

  function changerDate(d: string) {
    setDate(d);
    setHeure("");
    setOccupees([]);
    setErreur("");
  }

  function indisponible(h: string) {
    return occupees.includes(h) || (date === aujourdhui && h <= heureActuelle);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");
    setLoading(true);

    const f = new FormData(e.currentTarget);
    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        soin_slug: soinSlug,
        nom_complet: f.get("nom_complet"),
        telephone: f.get("telephone"),
        email: f.get("email"),
        date_rdv: date,
        heure_rdv: heure,
      }),
    });

    setLoading(false);

    if (res.ok) {
      setEnvoye(true);
      return;
    }

    const d = await res.json().catch(() => ({}));
    setErreur(d.error ?? "Une erreur est survenue. Réessayez.");

    // Créneau pris entre-temps : on recharge les heures et on désélectionne
    if (res.status === 409) {
      setHeure("");
      setVersion((v) => v + 1);
    }
  }

  if (envoye) {
    return (
      <div
        role="status"
        className="confirmation-carte relative self-start overflow-hidden rounded-xl border border-(--dore) bg-(--ivoire) px-8 py-12 text-center shadow-[0_18px_40px_rgba(63,69,53,0.10)]"
      >
        {/* Étoile qui brille */}
        <div className="relative mx-auto mb-6 h-20 w-20">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="confirmation-etoile h-20 w-20 text-[#FACC15]"
            fill="currentColor"
          >
            <path d="M12 1.5l2.6 6.9 7.4.5-5.7 4.7 1.9 7.2L12 16.9 5.8 20.8l1.9-7.2L2 8.9l7.4-.5L12 1.5z" />
          </svg>
          <span
            aria-hidden="true"
           className="confirmation-scintille absolute -left-3 bottom-2 text-sm text-[#FDE047]"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            style={{ animationDelay: "0.8s" }}
            className="confirmation-scintille absolute -left-3 bottom-2 text-sm text-(--dore)"
          >
            ✦
          </span>
        </div>

        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.28em] text-(--or-vieilli)">
          Bienvenue chez Essenti’Elle
        </p>
        <h3 className="mb-4 text-[30px] leading-tight">Merci, votre demande est envoyée</h3>
        <p className="mx-auto mb-7 max-w-[40ch] text-base text-(--gris)">
          Nous avons bien reçu votre demande et reviendrons vers vous très bientôt pour la
          confirmer.
        </p>

        {/* Récapitulatif */}
        <div className="mx-auto mb-8 max-w-sm rounded-[3px] border border-(--ligne) bg-(--beige) px-5 py-4 text-left">
          <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-(--or-vieilli)">
            Votre rendez-vous
          </p>
          <p className="text-lg">{soinNom}</p>
          <p className="text-sm text-(--gris)">
            {dateLisible(date)} à {heure}
          </p>
        </div>

        <Link
          href="/soins"
          className="inline-flex items-center gap-3 rounded-[3px] bg-(--olive) px-7 py-3 text-sm font-medium text-(--ivoire) transition-colors hover:bg-(--olive-profond)"
        >
          Retour aux soins
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="sm:col-span-2">
        <span className="mb-1 block text-sm">Nom complet</span>
        <input name="nom_complet" required autoComplete="name" className={champ} />
      </label>
      <label>
        <span className="mb-1 block text-sm">Téléphone</span>
        <input name="telephone" type="tel" required autoComplete="tel" className={champ} />
      </label>
      <label>
        <span className="mb-1 block text-sm">Email</span>
        <input name="email" type="email" required autoComplete="email" className={champ} />
      </label>
      <label>
        <span className="mb-1 block text-sm">Date</span>
        <input
          type="date"
          required
          min={aujourdhui}
          value={date}
          onChange={(e) => changerDate(e.target.value)}
          className={champ}
        />
      </label>
      <label>
        <span className="mb-1 block text-sm">Heure</span>
        <select
          required
          value={heure}
          onChange={(e) => setHeure(e.target.value)}
          className={champ}
          disabled={!date}
        >
          <option value="" disabled>
            {date ? "Choisir une heure" : "Choisir d'abord une date"}
          </option>
          {HEURES.map((h) => (
            <option key={h} value={h} disabled={indisponible(h)}>
              {h} {indisponible(h) ? "(indisponible)" : ""}
            </option>
          ))}
        </select>
      </label>

      {erreur && (
        <p role="alert" className="text-sm text-red-700 sm:col-span-2">
          {erreur}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || !date || !heure}
        className="rounded-[3px] bg-(--olive) px-6 py-3 text-sm font-medium text-(--ivoire) transition-colors hover:bg-(--olive-profond) disabled:opacity-60 sm:col-span-2"
      >
        {loading ? "Envoi…" : "Confirmer ma demande"}
      </button>
    </form>
  );
}