import Image from "next/image";

const LINKS = [
  { href: "#apropos", label: "À propos" },
  { href: "#soins", label: "Soins" },
  { href: "#reservation", label: "Réservation" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-(--ligne) bg-(--beige)/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#"
          className="flex items-center gap-3 font-(family-name:--font-titre) text-2xl font-semibold text-(--olive-profond)"
          aria-label="Essenti’Elle Soins, accueil"
        >
          <Image
            src="/images/Logo-soins.jpeg"
            alt=""
            width={48}
            height={48}
            className="h-11 w-11 rounded-full object-cover"
            priority
          />
          <span>Essenti’Elle Soins</span>
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-8 text-[13px] sm:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-(--noir) transition-colors hover:text-(--or-vieilli)">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#reservation"
          className="rounded-[3px] bg-(--olive) px-5 py-2 text-[13px] font-medium text-(--ivoire) transition-colors hover:bg-(--olive-profond)"
        >
          Réserver un soin
        </a>
      </div>
    </header>
  );
}
