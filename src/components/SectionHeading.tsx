"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function HeadingWord({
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
  const opacity = useTransform(progress, range, [0.22, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block mr-[0.25em] will-change-transform ${
        accent ? "text-violet-gradient" : ""
      }`}
    >
      {word}
    </motion.span>
  );
}

function ScrubInline({ text, accent }: { text: string; accent?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.94", "end 0.65"],
  });

  const words = [
    ...text.split(" ").filter(Boolean).map((w) => ({ w, accent: false })),
    ...(accent
      ? accent.split(" ").filter(Boolean).map((w) => ({ w, accent: true }))
      : []),
  ];

  return (
    <span ref={ref} className="inline">
      {words.map((item, i) => {
        const start = i / Math.max(words.length, 1);
        const end = Math.min(1, start + 0.25);
        return (
          <HeadingWord
            key={`${item.w}-${i}`}
            word={item.w}
            accent={item.accent}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </span>
  );
}

export function SectionHeading({
  index,
  kicker,
  title,
  accent,
  subtitle,
  align = "left",
  as: Tag = "h2",
}: {
  index: string;
  kicker: string;
  title: string;
  accent?: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={`${
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }`}
    >
      <div
        className={`inline-flex items-center gap-2.5 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        {/* Numéro pill inspiré d'adamperlis.com */}
        <span className="rounded-full bg-chip px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums text-violet-deep ring-1 ring-violet/15">
          {index}
        </span>
        {/* Kicker monospace inspiré de terminal-industries.com */}
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
          {kicker}
        </span>
      </div>

      <Tag className="mt-4 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
        <ScrubInline text={title} accent={accent} />
      </Tag>

      {subtitle ? (
        <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function Crosshair({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono text-[11px] leading-none text-ink/20 ${className}`}
    >
      +
    </span>
  );
}
