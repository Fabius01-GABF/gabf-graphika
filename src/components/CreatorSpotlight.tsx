"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Check, Download, Sparkles } from "lucide-react";
import { MouseEvent, useRef } from "react";
import { SITE, WEB_PROJECTS } from "@/lib/data";

/**
 * Carte créateur interactive inspirée de l'aperçu curseur de WebProjectsInteractive :
 * - Inclinaison 3D fluide au curseur sur le portrait
 * - Halo radial lavande dynamique qui suit la souris
 * - Badges satellites en parallaxe 3D flottante
 */
export function CreatorSpotlight({
  variant = "home",
}: {
  variant?: "home" | "about";
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const pxRaw = useMotionValue(0);
  const pyRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 180, damping: 24 });
  const px = useSpring(pxRaw, { stiffness: 160, damping: 22 });
  const py = useSpring(pyRaw, { stiffness: 160, damping: 22 });
  const negPx = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });
  const negPy = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(139, 70, 246, 0.14), rgba(194, 153, 253, 0.05) 45%, transparent 72%)`;

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
    rotateYRaw.set(nx * 10);
    rotateXRaw.set(-ny * 10);
    pxRaw.set(nx * 18);
    pyRaw.set(ny * 14);
    negPx.set(-nx * 14);
    negPy.set(-ny * 10);
  }

  function handleLeave() {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    pxRaw.set(0);
    pyRaw.set(0);
    negPx.set(0);
    negPy.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className={`group relative overflow-hidden rounded-3xl border border-ink/[0.08] bg-surface shadow-[0_22px_60px_-34px_rgba(30,30,38,0.24)] ${
        variant === "about"
          ? "grid gap-8 p-6 lg:grid-cols-[380px_1fr] lg:p-10"
          : "mt-12 grid gap-0 md:grid-cols-[340px_1fr]"
      }`}
    >
      {/* Halo radial lavande dynamique suivant le curseur */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Portrait 3D Tilt + Satellites flottants */}
      <div
        className={`relative z-10 flex items-center justify-center ${
          variant === "about" ? "" : "bg-gradient-to-br from-mist/70 via-canvas to-surface p-6"
        }`}
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className={`relative w-full overflow-hidden rounded-2xl border border-white/80 bg-wash shadow-[0_22px_48px_-24px_rgba(109,40,217,0.38)] ${
            variant === "about" ? "aspect-[4/5]" : "aspect-[4/5] max-w-[290px]"
          }`}
        >
          <Image
            src={SITE.portraitPath}
            alt={SITE.founder}
            fill
            sizes="(max-width: 768px) 92vw, 380px"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
          />

          {/* Signature discrète sur le portrait */}
          <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between text-white">
            <div>
              <p className="text-sm font-semibold tracking-tight">
                {SITE.founder}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
                GABF GRAPHIKA
              </p>
            </div>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
          </div>
        </motion.div>

        {/* Satellite pill 1 — parallaxe avant */}
        <motion.div
          aria-hidden="true"
          style={{ x: px, y: py }}
          className="pointer-events-none absolute top-5 right-3 hidden items-center gap-1.5 rounded-full border border-white/80 bg-white/90 px-3 py-1 font-mono text-[10.5px] font-medium text-violet-deep shadow-[0_12px_26px_-12px_rgba(109,40,217,0.4)] backdrop-blur-md sm:inline-flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-violet" />
          47+ visuels
        </motion.div>

        {/* Satellite pill 2 — parallaxe opposée */}
        <motion.div
          aria-hidden="true"
          style={{ x: negPx, y: negPy }}
          className="pointer-events-none absolute bottom-6 left-3 hidden items-center gap-1.5 rounded-full border border-white/80 bg-ink/90 px-3 py-1 font-mono text-[10.5px] font-medium text-white shadow-[0_12px_26px_-12px_rgba(30,30,38,0.45)] backdrop-blur-md sm:inline-flex"
        >
          {String(WEB_PROJECTS.length).padStart(2, "0")} sites web IA
        </motion.div>
      </div>

      {/* Contenu */}
      <div
        className={`relative z-10 flex flex-col justify-between ${
          variant === "about" ? "" : "p-6 sm:p-9"
        }`}
      >
        <div>
          {variant === "about" ? (
            <>
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                L&apos;envie de créer, la rigueur de livrer.
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-relaxed text-muted">
                <p>
                  GABF GRAPHIKA est né d&apos;une passion pour le design
                  graphique, découverte dès la fin de ma première année
                  d&apos;études en Génie Énergétique et Procédés. Ce qui a
                  commencé comme une expérimentation est rapidement devenu une
                  pratique exigeante : flyers, affiches, packs et supports
                  graphiques prennent forme pour des clients locaux et à
                  distance.
                </p>
                <p>
                  Aujourd&apos;hui, cette exigence s&apos;étend au web :
                  création de sites vitrines et de landing pages assistées par
                  l&apos;IA, avec la même attention portée au détail, à la
                  lisibilité et à la cohérence.
                </p>
                <p className="font-medium text-ink">
                  « Au fond, bien créer, c&apos;est simplifier. »
                </p>
              </div>

              <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-ink/[0.08] pt-6 sm:grid-cols-2">
                {[
                  { label: "Nom", value: SITE.founder },
                  { label: "Études", value: SITE.education },
                  { label: "Langues", value: SITE.languages },
                  { label: "Disponibilité", value: SITE.availability },
                ].map((row) => (
                  <div key={row.label}>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-faint">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-deep">
                Interlocuteur unique
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                Vous échangez directement avec moi.
              </h3>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                Étudiant en Génie Énergétique &amp; Procédés à l&apos;ENSGEP /
                UNSTIM et passionné de design depuis 2024, j&apos;accompagne
                chaque projet de l&apos;idée initiale jusqu&apos;à la livraison
                finale.
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {[
                  "Réponse rapide sous 24 h",
                  "Devis gratuit et transparent",
                  "2 séries de révisions incluses",
                  "Fichiers HD prêts print & web",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-transparent bg-canvas/70 px-3 py-2 text-sm text-ink-soft transition-colors duration-200 group-hover:border-violet/15 group-hover:bg-mist/50"
                  >
                    <Check className="h-4 w-4 shrink-0 text-violet" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={variant === "about" ? "/projets" : "/a-propos"}
            className="pill-cta"
          >
            <span>
              {variant === "about" ? "Voir le travail" : "Mon parcours"}
            </span>
            <span className="pill-badge">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
          <a
            href={SITE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="ghost-link"
          >
            <Download className="h-3.5 w-3.5" />
            Télécharger le CV (PDF)
          </a>
        </div>
      </div>
    </motion.div>
  );
}
