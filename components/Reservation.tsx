"use client";

import { useState } from "react";

const SOINS = [
  "Drainage lymphatique",
  "Massage anti-cellulite",
  "Kobido",
  "Massage bien-être",
  "Réflexologie",
  "Hijama",
  "Nutrition",
  "Kinésiologie",
];
const HEURES = ["10:00", "11:30", "14:00", "15:30"];

const champ =
  "w-full rounded-[3px] border border-[var(--ligne)] bg-[var(--ivoire)] px-4 py-3 text-base outline-none transition-colors focus:border-[var(--dore)]";

export default function Reservation() {
  const [envoye, setEnvoye] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // TODO : envoyer vers Supabase / une route API (email + WhatsApp à l'admin).
    console.log("Demande de réservation", data);
    setEnvoye(true);
  }

  return (
    <section id="reservation" className="bg-[var(--sable)] py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="mb-4 text-4xl md:text-[40px]">Réservez votre soin</h2>
          <p className="mb-6 max-w-[44ch] text-base text-[var(--gris)]">
            Choisissez votre soin, une date et un horaire. Nous confirmons votre demande par email
            et par WhatsApp.
          </p>
          <p className="text-sm text-[var(--gris)]">Du lundi au samedi, sur rendez-vous.</p>
        </div>

        {envoye ? (
          <div role="status" className="self-start rounded-[3px] border border-[var(--dore)] bg-[var(--ivoire)] p-8">
            <h3 className="mb-2 text-[26px]">Merci, votre demande est envoyée</h3>
            <p className="text-base">Vous recevrez une confirmation très bientôt.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className="mb-1 block text-sm">Soin choisi</span>
              <select name="soin" required className={champ} defaultValue="">
                <option value="" disabled>Choisir un soin</option>
                {SOINS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="mb-1 block text-sm">Nom complet</span>
              <input name="nom" required autoComplete="name" className={champ} />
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
              <input name="date" type="date" required className={champ} />
            </label>
            <label>
              <span className="mb-1 block text-sm">Heure</span>
              <select name="heure" required className={champ} defaultValue="">
                <option value="" disabled>Choisir une heure</option>
                {HEURES.map((h) => (
                  <option key={h}>{h}</option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="rounded-[3px] bg-[var(--olive)] px-6 py-3 text-sm font-medium text-[var(--ivoire)] transition-colors hover:bg-[var(--olive-profond)] sm:col-span-2"
            >
              Confirmer ma demande
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
