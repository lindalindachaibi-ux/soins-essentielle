"use client";

import { useEffect, useRef, useState } from "react";

const LAT = 33.8240441;
const LNG = 10.9883188;

const URL_CARTE = `https://www.google.com/maps?q=${encodeURIComponent(
  "Essenti'elle Soins et Bien-Être Tunisie"
)}&ll=${LAT},${LNG}&z=16&output=embed`;
const URL_ITINERAIRE = "https://maps.app.goo.gl/R48r2qQAXhnRj8736";
const URL_WHATSAPP = "https://wa.me/21623163109";

function Icone({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--beige) text-(--or-vieilli) transition duration-300 group-hover:scale-110 group-hover:bg-(--dore) group-hover:text-(--ivoire)">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </span>
  );
}

export default function Localisation() {
  const ref = useRef<HTMLElement>(null);
  const [vu, setVu] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setVu(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const reveal = (delai: number) => ({
    className: `reveal ${vu ? "reveal-vu" : ""}`,
    style: { transitionDelay: `${delai}ms` },
  });

  return (
    <section
      id="localisation"
      ref={ref}
      className="relative overflow-hidden py-12 md:py-16"
    >
      {/* Halos décoratifs */}
      <div
        aria-hidden="true"
        className="halo-doux pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-(--dore)/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="halo-doux pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-(--dore)/20 blur-3xl"
        style={{ animationDelay: "3s" }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div {...reveal(0)} className={`${reveal(0).className} mb-10 text-center md:mb-12`}>
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-(--or-vieilli)">
            Nous trouver
          </p>
          <h2 className="mb-4 text-4xl md:text-[40px]">Venez nous rendre visite</h2>
          <p className="mx-auto max-w-[56ch] text-base text-(--gris)">
            Un centre de soins et de bien-être exclusivement réservé aux femmes, à Midoun, Djerba.
          </p>
        </div>

        <div
          {...reveal(150)}
          className={`${reveal(150).className} grid overflow-hidden rounded-xl border border-(--ligne) bg-(--ivoire) shadow-[0_18px_40px_rgba(63,69,53,0.10)] lg:grid-cols-5`}
        >
          {/* Carte */}
          <div className="relative h-80 lg:col-span-3 lg:h-auto lg:min-h-115">
            <iframe
              title="Localisation d’Essenti’Elle Soins et Bien-Être sur Google Maps"
              src={URL_CARTE}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0 filter-[grayscale(0.35)_sepia(0.15)_contrast(0.95)]"
            />

            {/* Pastille flottante */}
            <div className="flotte pointer-events-none absolute bottom-5 left-5 flex items-center gap-3 rounded-full border border-(--ligne) bg-(--ivoire)/95 py-2 pl-3 pr-5 shadow-[0_8px_24px_rgba(63,69,53,0.18)] backdrop-blur-sm">
              <span className="relative flex h-3 w-3">
                <span className="ripple absolute inset-0 rounded-full bg-(--dore)" />
                <span className="relative h-3 w-3 rounded-full bg-(--or-vieilli)" />
              </span>
              <span className="text-sm text-(--olive-profond)">Midoun, Djerba</span>
            </div>
          </div>

          {/* Informations */}
          <div className="flex flex-col justify-center gap-5 p-7 md:p-8 lg:col-span-2">
            <div {...reveal(350)} className={`${reveal(350).className} group flex items-start gap-4`}>
              <Icone>
                <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </Icone>
              <div>
                <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-(--or-vieilli)">
                  Adresse
                </p>
                <p className="text-lg leading-snug">Essenti’Elle Soins & Bien-Être</p>
                <p className="text-[15px] text-(--gris)">Midoun, Djerba, Tunisie</p>
              </div>
            </div>

            <div {...reveal(500)} className={`${reveal(500).className} group flex items-start gap-4`}>
              <Icone>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </Icone>
              <div>
                <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-(--or-vieilli)">
                  Horaires
                </p>
                <p className="text-[15px] text-(--gris)">Sur rendez-vous, de 9h à 17h</p>
              </div>
            </div>

            <div {...reveal(650)} className={`${reveal(650).className} group flex items-start gap-4`}>
              <Icone>
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
              </Icone>
              <div>
                <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-(--or-vieilli)">
                  Contact
                </p>
                <ul className="grid gap-1 text-[15px] text-(--gris)">
                  <li>
                    WhatsApp :{" "}
                    <a
                      href={URL_WHATSAPP}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-(--olive-profond) underline-offset-4 hover:text-(--or-vieilli) hover:underline"
                    >
                      +216 23 163 109
                    </a>
                  </li>
                  <li>
                    Fixe :{" "}
                    <a
                      href="tel:+21636383800"
                      className="text-(--olive-profond) underline-offset-4 hover:text-(--or-vieilli) hover:underline"
                    >
                      +216 36 383 800
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div
              {...reveal(800)}
              className={`${reveal(800).className} flex flex-wrap items-center gap-4 pt-2`}
            >
              <a
                href={URL_ITINERAIRE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-[3px] bg-(--olive) px-7 py-3 text-sm font-medium text-(--ivoire) transition duration-300 hover:-translate-y-0.5 hover:bg-(--olive-profond) hover:shadow-[0_10px_24px_rgba(63,69,53,0.25)]"
              >
                Itinéraire
                <span aria-hidden="true">↗</span>
              </a>

             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}