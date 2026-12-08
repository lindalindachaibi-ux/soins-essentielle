import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSoinBySlug, getSoins } from "@/lib/soins";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const soins = await getSoins();
  return soins.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const soin = await getSoinBySlug(slug);
  if (!soin) return {};
  return {
    title: `${soin.nom} | Essenti’Elle`,
    description: soin.description_courte,
  };
}

export default async function SoinPage({ params }: Props) {
  const { slug } = await params;
  const soin = await getSoinBySlug(slug);
  if (!soin) notFound();

  return (
    <main className="pt-28 pb-24 md:pb-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-(--ligne) bg-(--sable)">
          {soin.video_url ? (
            <video
              className="aspect-4/5 h-full w-full object-cover"
              controls
              autoPlay
              muted
              loop
              playsInline
              poster={soin.image_url ?? undefined}
            >
              <source src={soin.video_url} type="video/mp4" />
            </video>
          ) : (
            soin.image_url && (
              <img
                src={soin.image_url}
                alt={soin.nom}
                className="aspect-4/5 h-full w-full object-cover"
              />
            )
          )}
        </div>

        <div className="flex flex-col justify-center">
          <Link
            href="/soins"
            className="mb-6 text-sm text-(--gris) hover:text-(--or-vieilli)"
          >
            ← Tous les soins
          </Link>

          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-(--or-vieilli)">
            Essenti’Elle
          </p>
          <h1 className="mb-4 text-4xl md:text-[44px]">{soin.nom}</h1>

          <div className="mb-6 flex items-center gap-2">
            <span className="rounded-full bg-(--beige) px-3 py-1 text-xs text-(--gris)">
              {soin.duree_minutes} min
            </span>
            <span className="rounded-full bg-(--olive-profond) px-3 py-1 text-xs font-medium text-(--ivoire)">
              {Number(soin.prix)} DT
            </span>
          </div>

          <p className="mb-6 text-base leading-7 text-(--gris)">
            {soin.description ?? soin.description_courte}
          </p>

          {soin.benefices && soin.benefices.length > 0 && (
            <ul className="mb-8 grid gap-2 text-[15px]">
              {soin.benefices.map((b) => (
                <li key={b} className="flex gap-2">
                  <span aria-hidden="true" className="text-(--or-vieilli)">✦</span>
                  {b}
                </li>
              ))}
            </ul>
          )}

          <Link
            href={`/reservation/${soin.slug}`}
            className="inline-flex w-fit rounded-[3px] bg-(--olive) px-6 py-3 text-sm font-medium text-(--ivoire) transition-colors hover:bg-(--olive-profond)"
          >
            Réserver ce soin
          </Link>
        </div>
      </div>
    </main>
  );
}