"use client";

import { motion } from "framer-motion";

/**
 * Mosaïque de carreaux 3D en verre dépoli lavande/violet,
 * avec cycles d'apparition, fondu et réapparition fluides.
 */
const TILE_ROWS = [
  // [intensité 0 = vide, 1 = léger, 2 = moyen, 3 = fort]
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
  [1, 1, 0, 0, 0, 0, 0, 1, 1, 2],
  [1, 2, 1, 1, 0, 0, 1, 1, 2, 2],
  [2, 2, 2, 2, 1, 1, 2, 2, 2, 1],
  [2, 3, 3, 2, 2, 2, 2, 1, 1, 1],
  [2, 2, 3, 3, 3, 2, 2, 1, 1, 0],
];

// Décalages et durées déterministes pour un effet organique vivant
function tileTiming(rIdx: number, cIdx: number) {
  const seed = (rIdx * 13 + cIdx * 7) % 11;
  return {
    duration: 4.8 + (seed % 5) * 1.1,
    delay: seed * 0.45,
    shouldPulseDeep: (rIdx + cIdx) % 3 === 0,
  };
}

export function LavenderMosaic({
  variant = "hero",
}: {
  variant?: "hero" | "finale";
}) {
  const rows = variant === "finale" ? TILE_ROWS.slice(2) : TILE_ROWS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Halo lavande organique animé sous la mosaïque */}
      <motion.div
        animate={{
          opacity: [0.85, 1, 0.85],
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute inset-x-0 bottom-0 ${
          variant === "finale" ? "h-[95%]" : "h-[72%]"
        }`}
        style={{
          background:
            variant === "finale"
              ? "radial-gradient(62% 85% at 50% 95%, rgba(139,70,246,0.48) 0%, rgba(183,130,252,0.28) 42%, rgba(244,243,247,0) 78%)"
              : "radial-gradient(58% 72% at 38% 100%, rgba(139,70,246,0.42) 0%, rgba(194,153,253,0.26) 44%, rgba(244,243,247,0) 78%)",
        }}
      />
      <motion.div
        animate={{
          opacity: [0.6, 0.95, 0.6],
          x: [0, -18, 0],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-6%] bottom-[6%] h-[46%] w-[42%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(192,132,252,0.34) 0%, rgba(244,243,247,0) 72%)",
        }}
      />

      {/* Grille de carreaux 3D translucides avec apparitions / fondus / réapparitions */}
      <div
        className={`absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-2 sm:px-4 ${
          variant === "finale" ? "opacity-85" : "opacity-95"
        }`}
        style={{
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,1) 52%, rgba(0,0,0,0.45) 82%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,1) 52%, rgba(0,0,0,0.45) 82%, transparent 100%)",
        }}
      >
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-10 sm:gap-2.5 translate-y-4">
          {rows.map((row, rIdx) =>
            row.map((level, cIdx) => {
              if (level === 0) {
                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className={`aspect-square ${
                      cIdx >= 6 ? "hidden sm:block" : ""
                    }`}
                  />
                );
              }

              const baseOpacity = level === 3 ? 0.96 : level === 2 ? 0.84 : 0.56;
              const { duration, delay, shouldPulseDeep } = tileTiming(rIdx, cIdx);
              const lowOpacity = shouldPulseDeep ? 0.14 : Math.max(0.28, baseOpacity - 0.36);

              return (
                <motion.div
                  key={`${rIdx}-${cIdx}`}
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{
                    opacity: [lowOpacity, baseOpacity, baseOpacity, lowOpacity],
                    y: [4, -2, -2, 4],
                    scale: [0.97, 1, 1.01, 0.97],
                  }}
                  transition={{
                    duration,
                    delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`aspect-square will-change-transform ${
                    cIdx >= 6 ? "hidden sm:block" : ""
                  } ${
                    level === 3
                      ? "frosted-tile frosted-tile-strong"
                      : "frosted-tile"
                  }`}
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export function SparkleMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={{ rotate: [0, 6, 0, -4, 0], scale: [1, 1.06, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M11 2C11.4 7.8 13.2 9.6 19 10C13.2 10.4 11.4 12.2 11 18C10.6 12.2 8.8 10.4 3 10C8.8 9.6 10.6 7.8 11 2Z"
        fill="url(#sparkle-grad)"
      />
      <path
        d="M22 14C22.25 17 23 17.75 26 18C23 18.25 22.25 19 22 22C21.75 19 21 18.25 18 18C21 17.75 21.75 17 22 14Z"
        fill="#a46bf9"
        opacity="0.85"
      />
      <defs>
        <linearGradient id="sparkle-grad" x1="3" y1="2" x2="19" y2="18">
          <stop offset="0%" stopColor="#1e1e26" />
          <stop offset="100%" stopColor="#8b46f6" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}
