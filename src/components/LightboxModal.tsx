"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

export interface LightboxPayload {
  title: string;
  subtitle?: string;
  images: string[];
  index: number;
}

export function LightboxModal({
  payload,
  onClose,
  onNavigate,
}: {
  payload: LightboxPayload | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onNavigate((payload.index + 1) % payload.images.length);
      }
      if (e.key === "ArrowLeft") {
        onNavigate(
          (payload.index - 1 + payload.images.length) % payload.images.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [payload, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {payload && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/75 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={payload.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-surface shadow-2xl"
          >
            {/* En-tête */}
            <div className="flex items-center justify-between border-b border-ink/[0.08] px-5 py-3.5 sm:px-6">
              <div className="min-w-0">
                <h3 className="truncate text-[15px] font-semibold text-ink">
                  {payload.title}
                </h3>
                {payload.subtitle ? (
                  <p className="truncate font-mono text-[11px] text-muted">
                    {payload.subtitle}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center gap-3">
                {payload.images.length > 1 ? (
                  <span className="rounded-full bg-mist px-2.5 py-1 font-mono text-[11px] tabular-nums text-violet-deep">
                    {payload.index + 1} / {payload.images.length}
                  </span>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fermer l'aperçu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink transition-colors hover:bg-mist hover:text-violet-deep"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image principale */}
            <div className="relative flex flex-1 items-center justify-center bg-wash/70 p-4 sm:p-6">
              <div className="relative h-[62vh] w-full">
                <Image
                  src={payload.images[payload.index]}
                  alt={`${payload.title} — visuel ${payload.index + 1}`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 95vw, 960px"
                />
              </div>

              {payload.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Image précédente"
                    onClick={() =>
                      onNavigate(
                        (payload.index - 1 + payload.images.length) %
                          payload.images.length
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white/90 text-ink shadow-md transition-transform hover:scale-105 hover:text-violet-deep"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Image suivante"
                    onClick={() =>
                      onNavigate((payload.index + 1) % payload.images.length)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white/90 text-ink shadow-md transition-transform hover:scale-105 hover:text-violet-deep"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
