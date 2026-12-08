import { notFound } from "next/navigation";
import { getSoinBySlug } from "@/lib/soins";
import ReservationForm from "@/components/ReservationForm";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export default async function ReservationPage({ params }: Props) {
  const { slug } = await params;
  const soin = await getSoinBySlug(slug);
  if (!soin) notFound();

  return (
    <main className="bg-(--sable) pt-28 pb-24 md:pb-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h1 className="mb-4 text-4xl md:text-[40px]">Réservez votre soin</h1>
          <p className="mb-6 max-w-[44ch] text-base text-(--gris)">
            Complétez vos coordonnées et choisissez une date et un horaire. Nous confirmons votre
            demande par email et par WhatsApp.
          </p>

          <div className="rounded-xl border border-(--ligne) bg-(--ivoire) p-6">
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-(--or-vieilli)">
              Soin choisi
            </p>
            <h2 className="mb-3 text-[26px]">{soin.nom}</h2>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-(--beige) px-3 py-1 text-xs text-(--gris)">
                {soin.duree_minutes} min
              </span>
              <span className="rounded-full bg-(--olive-profond) px-3 py-1 text-xs font-medium text-(--ivoire)">
                {Number(soin.prix)} DT
              </span>
            </div>
          </div>

          <p className="mt-6 text-sm text-(--gris)">Du lundi au samedi, sur rendez-vous.</p>
        </div>

        <ReservationForm soinSlug={soin.slug} soinNom={soin.nom} />
      </div>
    </main>
  );
}