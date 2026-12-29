"use client";

import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

const WORDS: { text: string; accent?: boolean }[] = [
  { text: "Un" },
  { text: "bon" },
  { text: "design" },
  { text: "ne" },
  { text: "crie" },
  { text: "pas." },
  { text: "Il" },
  { text: "clarifie,", accent: true },
  { text: "rassure", accent: true },
  { text: "et" },
  { text: "transforme", accent: true },
  { text: "un" },
  { text: "premier" },
  { text: "regard" },
  { text: "en" },
  { text: "vrai" },
  { text: "projet." },
];

const MARQUEE_ITEMS = [
  "Flyers & Affiches",
  "Packs Événementiels",
  "Bâches Grand Format",
  "Kakémonos",
  "Social Media Design",
  "Cartes & Badges",
  "Next.js · React",
  "Tailwind CSS",
  "Création Web IA",
  "Déploiement Vercel",
];

function ScrubWord({
  word,
  accent,
  progress,
  range,
}: {
  word: string;
  accent?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [8, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block mr-[0.26em] will-change-transform ${
        accent ? "text-violet-gradient" : "text-ink"
      }`}
    >
      {word}
    </motion.span>
  );
}

/**
 * Section manifeste inspirée directement d'adamperlis.com :
 * - Révélation mot par mot synchronisée au scroll (scroll-scrubbed lyric reveal)
 * - Bandeau marquee infini à masquage latéral doux (edge fade mask)
 */
export function AdamPerlisManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden border-b border-ink/[0.06] bg-canvas py-24 sm:py-32"
    >
      {/* Léger halo lavande central */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 55% at 50% 50%, rgba(164,107,249,0.12) 0%, rgba(244,243,247,0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-ink/[0.08] bg-surface/80 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-violet" />
          Manifeste
        </div>

        <p className="text-[clamp(1.85rem,4.6vw,3.45rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-balance">
          {WORDS.map((item, i) => {
            const start = i / WORDS.length;
            const end = Math.min(1, start + 0.14);
            return (
              <ScrubWord
                key={`${item.text}-${i}`}
                word={item.text}
                accent={item.accent}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </p>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
          Clarté · Exigence · Impact
        </p>
      </div>

      {/* Marquee infini avec masque fondu latéral (technique adamperlis.com) */}
      <div
        aria-hidden="true"
        className="relative mt-20 w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%)",
        }}
      >
        <div className="animate-marquee flex w-max items-center gap-3">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-ink/[0.08] bg-surface/85 px-4 py-2 font-mono text-[11.5px] uppercase tracking-[0.1em] text-ink-soft shadow-2xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lavender" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
