"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// 7 images portrait (3:4) dans /public/hero/ : 1.jpg … 7.jpg. L'image du milieu est la plus grande.
const IMAGES = [1, 2, 3, 4, 5, 6, 7].map((n) => `/hero/${n}.jpg`);
type Phase = "strip" | "stack";

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("strip");
  const [active, setActive] = useState(3);
  const [w, setW] = useState(180);
  const mid = Math.floor(IMAGES.length / 2);

  // Parallax : la galerie descend plus lentement que la page, le texte monte un peu.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const galleryY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  useEffect(() => {
    const onResize = () => setW(Math.min(210, Math.max(96, window.innerWidth * 0.14)));
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Boucle : bande → carte unique qui défile → bande
  useEffect(() => {
    if (reduce) return;
    let stop = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      while (!stop) {
        setPhase("strip");
        await wait(4000);
        if (stop) break;
        setPhase("stack");
        await wait(650);
        for (let i = 0; i < IMAGES.length && !stop; i++) {
          setActive(i);
          await wait(320);
        }
        setActive(mid);
        await wait(400);
      }
    })();
    return () => {
      stop = true;
    };
  }, [reduce, mid]);

  return (
    <section ref={ref} className="relative min-h-svh overflow-hidden pt-16">
      {/* Galerie centrée */}
      <motion.div style={{ y: reduce ? 0 : galleryY }} className="absolute inset-x-0 top-[44%] h-0">
        {IMAGES.map((src, i) => {
          const d = i - mid;
          const isMid = d === 0;
          const inStrip = phase === "strip";
          return (
            <motion.div
              key={src}
              className="absolute left-1/2 top-1/2 overflow-hidden rounded-[3px] bg-(--sable)"
              style={{
                width: w,
                aspectRatio: "3 / 4",
                marginLeft: -w / 2,
                marginTop: -(w * 2) / 3,
                zIndex: i === active && !inStrip ? 10 : isMid ? 5 : 1,
              }}
              initial={false}
              animate={{
                x: inStrip ? d * w * 1.06 + Math.sign(d) * w * 0.12 : 0,
                scale: inStrip ? (isMid ? 1.18 : 1) : 0.72,
                opacity: inStrip || i === active ? 1 : 0,
                boxShadow: inStrip ? "0 0 0 0px rgba(201,169,110,0)" : "0 0 0 4px rgba(201,169,110,1)",
              }}
              transition={{ duration: reduce ? 0 : 0.6, ease: [0.65, 0, 0.35, 1] }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                draggable={false}
                onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                className="h-full w-full object-cover"
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Texte */}
      <motion.div
        style={{ y: reduce ? 0 : textY }}
        className="absolute inset-x-0 bottom-0 mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-20 md:flex-row md:items-end md:justify-between"
      >
        <h1 className="max-w-[14ch] text-5xl md:text-7xl">
          Prenez soin de vous, <em className="italic">en profondeur</em>
        </h1>
        <div className="max-w-sm">
          <p className="mb-6 text-base text-(--gris)">
            Massage anti-cellulite, Kobido et drainage lymphatique. Un moment lent et enveloppant
            pour relâcher les tensions et retrouver votre énergie.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#reservation"
              className="rounded-[3px] bg-(--olive) px-6 py-3 text-sm font-medium text-(--ivoire) transition-colors hover:bg-(--olive-profond)"
            >
              Réserver un soin
            </a>
            <a
              href="#soins"
              className="rounded-[3px] border border-(--dore) px-6 py-3 text-sm font-medium text-(--noir) transition-colors hover:border-(--or-vieilli)"
            >
              Découvrir les soins
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
