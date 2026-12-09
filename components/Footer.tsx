const RESEAUX = [
  {
    nom: "Instagram",
    href: "https://www.instagram.com/essentielle_formation_bienetre",
    icone: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    nom: "Facebook",
    href: "https://www.facebook.com/people/EssentiElle-Formation-Bien-%C3%8Atre-Tunisie/61593057701789/",
    icone: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    nom: "TikTok",
    href: "https://www.tiktok.com/@essentielle.formation.tn",
    icone: <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />,
  },
  {
    nom: "WhatsApp",
    href: "https://wa.me/21623163109",
    icone: (
      <>
        <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" />
        <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-.9.7a4 4 0 0 1-1.9-1.9l.7-.9-1-2L9 9.5z" />
      </>
    ),
  },
];

const LIENS = [
  { nom: "Nos soins", href: "/soins", externe: false },
  { nom: "Nous trouver", href: "/#localisation", externe: false },
  { nom: "Formations en ligne", href: "https://plateforme.essentielle-bienetre.com", externe: true },
  { nom: "Centre de formation", href: "https://www.essentielle-bienetre.com", externe: true },
];

export default function Footer() {
  return (
    <footer className="bg-(--olive-profond) py-12 text-(--ivoire)">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Marque */}
          <div>
            <p className="mb-1 text-sm text-(--sable)">Soins &amp; bien-être</p>
            <p className="mb-6 font-(family-name:--font-titre) text-3xl font-semibold">
              Essenti’Elle
            </p>
            <p className="text-sm text-(--sable)">Du lundi au samedi, sur rendez-vous</p>
            
             <p className="text-sm text-(--sable)">
              Fixe :{" "}
              <a
                href="tel:+21636383800"
                className="transition-colors hover:text-(--ivoire)"
              >
                +216 36 383 800
              </a>
            </p>
          </div>

          {/* Liens */}
          <nav aria-label="Liens du pied de page">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-(--dore)">
              Explorer
            </p>
            <ul className="grid gap-2 text-sm text-(--sable)">
              {LIENS.map((l) => (
                <li key={l.nom}>
                  <a
                    href={l.href}
                    {...(l.externe ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="transition-colors hover:text-(--ivoire)"
                  >
                    {l.nom}
                    {l.externe && <span aria-hidden="true"> ↗</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Réseaux */}
          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-(--dore)">
              Suivez-nous
            </p>
            <ul className="flex flex-wrap gap-3">
              {RESEAUX.map((r) => (
                <li key={r.nom}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={r.nom}
                    title={r.nom}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-(--sable)/40 text-(--sable) transition duration-300 hover:-translate-y-0.5 hover:border-(--dore) hover:bg-(--dore) hover:text-(--olive-profond)"
                  >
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
                      {r.icone}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-(--sable)/20 pt-5 text-xs text-(--sable)">
          © {new Date().getFullYear()} Essenti’Elle Soins &amp; Bien-Être · Midoun, Djerba
        </div>
      </div>
    </footer>
  );
}