"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Globe, Layers } from "lucide-react";
import { MouseEvent, useState } from "react";
import { WebProject } from "@/lib/data";

/**
 * Liste interactive inspirée du .pidx de gajone.dev :
 * survoler un projet fait apparaître un aperçu flottant fluide qui suit le curseur.
 */
export function WebProjectsInteractive({
  projects,
  onSelect,
}: {
  projects: WebProject[];
  onSelect: (project: WebProject) => void;
}) {
  const [hovered, setHovered] = useState<WebProject | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateRaw = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });
  const springRotate = useSpring(rotateRaw, { stiffness: 180, damping: 22 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    // Coordonnées relatives au viewport pour un aperçu fixe fluide
    const vx = e.movementX;
    rotateRaw.set(Math.max(-4, Math.min(4, vx * 0.25)));
    mouseX.set(e.clientX + 26);
    mouseY.set(e.clientY - 125);
  }

  function handleMouseLeave() {
    setHovered(null);
    rotateRaw.set(0);
  }

  return (
    <div
      className="relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="divide-y divide-ink/[0.08] overflow-hidden rounded-3xl border border-ink/[0.08] bg-surface shadow-[0_14px_40px_-28px_rgba(30,30,38,0.16)]">
        {projects.map((project, idx) => {
          const isActive = hovered?.id === project.id;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.03, 0.24),
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setHovered(project)}
              onClick={() => onSelect(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(project);
                }
              }}
              className={`group relative flex cursor-pointer flex-col gap-3 px-5 py-5 transition-colors duration-250 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6 ${
                isActive ? "bg-mist/55" : "hover:bg-mist/35"
              }`}
            >
              {/* Indicateur latéral violet glissant */}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-violet-deep via-violet to-lavender transition-opacity duration-250 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />

              <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                <span className="font-mono text-xs font-medium tabular-nums text-faint transition-colors group-hover:text-violet-deep">
                  {project.index}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[clamp(1.15rem,2.1vw,1.6rem)] font-semibold tracking-[-0.025em] text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:text-violet-deep">
                      {project.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 ring-1 ring-emerald-200/70">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      En ligne
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 max-w-xl text-sm text-muted">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3 pl-8 sm:pl-0">
                <span className="hidden rounded-full border border-ink/[0.08] bg-canvas px-3 py-1 font-mono text-[11px] text-muted md:inline-flex">
                  {project.category}
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(project);
                  }}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-soft transition-colors hover:text-violet-deep"
                >
                  <Layers className="h-3.5 w-3.5" />
                  Détails
                </button>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 font-mono text-[11px] font-medium text-white transition-all hover:bg-violet-deep"
                >
                  Visiter
                  <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Aperçu flottant suivant le curseur (inspiration gajone.dev/projects) */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="cursor-preview"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: springX,
              top: springY,
              rotate: springRotate,
            }}
            className="pointer-events-none fixed z-[70] hidden w-[320px] overflow-hidden rounded-2xl border border-white/80 bg-surface/95 shadow-[0_28px_60px_-20px_rgba(109,40,217,0.42)] backdrop-blur-xl lg:block"
          >
            {/* Barre de navigateur miniature */}
            <div
              className={`relative bg-gradient-to-br ${hovered.accent} p-4 text-white`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/60" />
                  <span className="h-2 w-2 rounded-full bg-white/40" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] backdrop-blur-sm">
                  <Globe className="h-2.5 w-2.5" />
                  Live · {hovered.index}
                </span>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[10px] text-white/80 truncate">
                  {hovered.url.replace("https://", "").replace(/\/$/, "")}
                </p>
                <p className="mt-1 text-xl font-bold tracking-tight">
                  {hovered.title}
                </p>
              </div>
            </div>

            <div className="p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-violet-deep">
                {hovered.category}
              </p>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-soft">
                {hovered.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {hovered.features.slice(0, 2).map((feat) => (
                  <span
                    key={feat}
                    className="rounded-full bg-mist px-2 py-0.5 text-[10px] text-violet-deep line-clamp-1 max-w-full"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
