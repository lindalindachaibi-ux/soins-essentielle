import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FormuleEssentielle from "@/components/FormuleEssentielle";
import { getFormules } from "@/lib/formules";
import Link from "next/link";
import Localisation from "@/components/Localisation";
import Temoignages from "@/components/Temoignages";
import Footer from "@/components/Footer";
import SoinsAccueil from "@/components/SoinsAccueil";

export const revalidate = 0;

export default async function Page() {
  const formules = await getFormules();
  const formuleSignature = formules.find(
    (formule) =>
      formule.mise_en_avant && formule.soins.length >= formule.nb_seances
  );

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        {formuleSignature && (
          <>
            <FormuleEssentielle f={formuleSignature} />
            <div className="flex justify-center px-6 pb-6 pt-5">
              <Link
                href="/formules"
                className="group inline-flex items-center gap-4 rounded-full border border-white/70 bg-linear-to-r from-(--dore) to-(--or-vieilli) px-7 py-3.5 text-sm font-semibold tracking-wide text-(--olive-profond) shadow-[0_12px_30px_rgba(176,141,79,0.3)] ring-1 ring-(--dore)/50 transition duration-300 hover:-translate-y-1 hover:brightness-105 hover:shadow-[0_18px_38px_rgba(176,141,79,0.4)] active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Voir toutes les formules
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-(--olive-profond) text-(--dore) shadow-inner transition duration-300 group-hover:translate-x-1 group-hover:bg-[#1a1a17] group-hover:text-(--ivoire) motion-reduce:transition-none"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M3.5 10h13M11 4.5l5.5 5.5-5.5 5.5" />
                  </svg>
                </span>
              </Link>
            </div>
          </>
        )}
        <SoinsAccueil />
        <Temoignages />
        <Localisation />
      </main>
      <Footer />
    </>
  );
}
