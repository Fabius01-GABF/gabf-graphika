"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Globe, X } from "lucide-react";
import { useEffect } from "react";
import { WebProject } from "@/lib/data";

export function WebProjectModal({
  project,
  onClose,
}: {
  project: WebProject | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-ink/10 bg-surface shadow-2xl"
          >
            {/* Capture réelle du site en en-tête */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-ink/[0.08] bg-wash">
              <Image
                src={project.previewImage}
                alt={`Aperçu de ${project.title}`}
                fill
                sizes="(max-width: 640px) 95vw, 576px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink/55 text-white backdrop-blur-sm transition-colors hover:bg-violet"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute right-5 bottom-4 left-5 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] backdrop-blur-md">
                  <Globe className="h-3 w-3" />
                  En ligne · {project.index}
                </span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="text-xs text-white/85">{project.category}</p>
              </div>
            </div>

            <div className="p-6">
              <p className="text-[15px] leading-relaxed text-ink-soft">
                {project.summary}
              </p>

              <h4 className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                Ce qui est inclus
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-ink-soft"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.08] pt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="ghost-link"
                >
                  Fermer
                </button>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-cta"
                >
                  <span>Visiter le site</span>
                  <span className="pill-badge">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
