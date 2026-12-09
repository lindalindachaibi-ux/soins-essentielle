
import { Parallax, ParallaxImage } from "./Parallax";

export default function About() {
  return (
    <section id="apropos" className="bg-(--sable) py-12 md:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-12">

        {/* Vidéo et photo avec effet Parallax */}
        <div className="relative mx-auto h-115 w-full max-w-md md:h-140">
          <Parallax speed={30} className="absolute left-0 top-0 w-[72%]">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              className="aspect-3/4 w-full rounded-[3px] object-cover"
            >
              <source
                src="/images/candel-essentielle.mp4"
                type="video/mp4"
              />
            </video>
          </Parallax>

          <Parallax speed={70} className="absolute bottom-0 right-0 w-[46%]">
            <ParallaxImage
              src="/images/salle-de-soin.png"
              className="aspect-square rounded-[3px] border-4 border-(--sable)"
            />
          </Parallax>
        </div>

        <div>
          <h2 className="mb-6 text-4xl md:text-[40px]">
            Un lieu calme, pensé pour vous
          </h2>

          <p className="mb-4 max-w-[60ch] text-base">
            Essenti’Elle est un centre de soins 100% femmes où chaque rendez-vous commence par l’écoute. Nous
            adaptons le geste, la pression et le rythme à ce que votre corps demande ce jour-là.
          </p>

          <p className="mb-8 max-w-[60ch] text-base text-(--gris)">
            Huiles chaudes, lumière douce, linge beige : tout est fait pour que vous repartiez
            légère et apaisée.
          </p>

          <p className="font-(family-name:--font-signature) text-5xl text-(--or-vieilli)">
            Douceur &amp; sérénité
          </p>
        </div>

      </div>
    </section>
  );
}
