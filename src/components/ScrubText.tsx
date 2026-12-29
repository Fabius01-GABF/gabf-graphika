"use client";

import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

function ScrubWordItem({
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
  const opacity = useTransform(progress, range, [0.18, 1]);
  const y = useTransform(progress, range, [8, 0]);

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

/**
 * Révélation mot par mot synchronisée au scroll (inspiration adamperlis.com),
 * réutilisable sur les grands titres et phrases clés du portfolio.
 */
export function ScrubText({
  text,
  accent,
  className = "",
  as: Tag = "h2",
}: {
  text: string;
  accent?: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "end 0.58"],
  });

  const baseWords = text.split(" ").filter(Boolean).map((w) => ({
    text: w,
    accent: false,
  }));
  const accentWords = accent
    ? accent.split(" ").filter(Boolean).map((w) => ({
        text: w,
        accent: true,
      }))
    : [];
  const allWords = [...baseWords, ...accentWords];

  return (
    <div ref={ref}>
      <Tag className={className}>
        {allWords.map((item, idx) => {
          const start = idx / Math.max(allWords.length, 1);
          const end = Math.min(1, start + 0.22);
          return (
            <ScrubWordItem
              key={`${item.text}-${idx}`}
              word={item.text}
              accent={item.accent}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </Tag>
    </div>
  );
}
