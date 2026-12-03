import { ParallaxImage } from "./Parallax";

/** Bandeau plein écran avec image en parallax. */
export default function Pause() {
  return (
    <section className="relative h-[70vh] min-h-[420px] overflow-hidden bg-[var(--olive-profond)]">
      <ParallaxImage src="/images/pause.jpg" className="absolute inset-0 h-full" range={14} />
      <div className="absolute inset-0 bg-[var(--olive-profond)]/55" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h2 className="mb-8 text-4xl text-[var(--ivoire)] md:text-6xl">Offrez-vous une pause</h2>
        <a
          href="#reservation"
          className="rounded-[3px] bg-[var(--olive)] px-7 py-3 text-sm font-medium text-[var(--ivoire)] transition-colors hover:bg-[var(--ivoire)] hover:text-[var(--olive-profond)]"
        >
          Réserver maintenant
        </a>
      </div>
    </section>
  );
}
