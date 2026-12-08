import { ParallaxImage } from "./Parallax";

/** Bandeau plein écran avec image en parallax. */
export default function Pause() {
  return (
    <section className="relative h-[70vh] min-h-105 overflow-hidden bg-(--olive-profond)">
      <ParallaxImage src="/images/pause.jpg" className="absolute inset-0 h-full" range={14} />
      <div className="absolute inset-0 bg-(--olive-profond)/55" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h2 className="mb-8 text-4xl text-(--ivoire) md:text-6xl">Offrez-vous une pause</h2>
        <a
          href="/soins"
          className="rounded-[3px] bg-(--olive) px-7 py-3 text-sm font-medium text-(--ivoire) transition-colors hover:bg-(--ivoire) hover:text-(--olive-profond)"
        >
          Réserver maintenant
        </a>
      </div>
    </section>
  );
}
