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
import { MouseEvent, useRef, useState } from "react";
import { SITE, WEB_PROJECTS } from "@/lib/data";

/**
 * Carte créateur interactive :
 * - Dans l'arène du portrait, la photo esquive dynamiquement le curseur
 *   (« le curseur chasse la photo sans l'atteindre ») avec inertie spring.
 * - Halo radial lavande dynamique suivant le curseur sur la carte.
 * - Badges satellites en parallaxe 3D flottante.
 */
export function CreatorSpotlight({
  variant = "home",
}: {
  variant?: "home" | "about";
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const [dodging, setDodging] = useState(false);

  // Halo global de la carte
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(440px circle at ${mouseX}px ${mouseY}px, rgba(139, 70, 246, 0.14), rgba(194, 153, 253, 0.05) 45%, transparent 72%)`;

  // Position d'esquive de la photo (chase/evade physics)
  const evadeXRaw = useMotionValue(0);
  const evadeYRaw = useMotionValue(0);
  const tiltZRaw = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  // Satellites parallaxe
  const pxRaw = useMotionValue(0);
  const pyRaw = useMotionValue(0);
  const negPxRaw = useMotionValue(0);
  const negPyRaw = useMotionValue(0);

  const evadeX = useSpring(evadeXRaw, { stiffness: 320, damping: 22, mass: 0.55 });
  const evadeY = useSpring(evadeYRaw, { stiffness: 320, damping: 22, mass: 0.55 });
  const tiltZ = useSpring(tiltZRaw, { stiffness: 260, damping: 20 });
  const rotateX = useSpring(rotateXRaw, { stiffness: 200, damping: 22 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 200, damping: 22 });

  const px = useSpring(pxRaw, { stiffness: 160, damping: 22 });
  const py = useSpring(pyRaw, { stiffness: 160, damping: 22 });
  const negPx = useSpring(negPxRaw, { stiffness: 160, damping: 22 });
  const negPy = useSpring(negPyRaw, { stiffness: 160, damping: 22 });

  function handleCardMove(e: MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
    pxRaw.set(nx * 18);
    pyRaw.set(ny * 14);
    negPxRaw.set(-nx * 14);
    negPyRaw.set(-ny * 10);
  }

  function handleStageMove(e: MouseEvent<HTMLDivElement>) {
    const stage = stageRef.current;
    const photo = photoRef.current;
    if (!stage || !photo) return;

    const sRect = stage.getBoundingClientRect();
    const pWidth = photo.offsetWidth;
    const pHeight = photo.offsetHeight;

    // Déplacement maximal autorisé dans l'arène (marge de sécurité 12px)
    const maxOffsetX = Math.max(24, (sRect.width - pWidth) / 2 - 12);
    const maxOffsetY = Math.max(20, (sRect.height - pHeight) / 2 - 12);

    // Centre naturel de l'arène
    const stageCenterX = sRect.left + sRect.width / 2;
    const stageCenterY = sRect.top + sRect.height / 2;

    // Position actuelle visée de la photo
    const curCenterX = stageCenterX + evadeXRaw.get();
    const curCenterY = stageCenterY + evadeYRaw.get();

    // Vecteur répulsion curseur -> photo
    let dx = curCenterX - e.clientX;
    let dy = curCenterY - e.clientY;
    let dist = Math.hypot(dx, dy);

    // Rayon de fuite généreux pour que le curseur ne puisse pas l'attraper
    const evadeRadius = 155;

    if (dist < evadeRadius) {
      setDodging(true);
      if (dist < 1) {
        dx = 1;
        dy = -0.6;
        dist = Math.hypot(dx, dy);
      }

      const ux = dx / dist;
      const uy = dy / dist;

      // On pousse vivement à l'opposé du curseur
      const push = (evadeRadius - dist) * 1.15 + 22;
      let nextX = evadeXRaw.get() + ux * push;
      let nextY = evadeYRaw.get() + uy * push;

      // Si bloqué contre un bord de l'arène, glisse latéralement vers le côté opposé au curseur
      if (Math.abs(nextX) > maxOffsetX) {
        nextX = e.clientX < stageCenterX ? maxOffsetX : -maxOffsetX;
      }
      if (Math.abs(nextY) > maxOffsetY) {
        nextY = e.clientY < stageCenterY ? maxOffsetY : -maxOffsetY;
      }

      // Clamp strict
      nextX = Math.max(-maxOffsetX, Math.min(maxOffsetX, nextX));
      nextY = Math.max(-maxOffsetY, Math.min(maxOffsetY, nextY));

      evadeXRaw.set(nextX);
      evadeYRaw.set(nextY);
      tiltZRaw.set(Math.max(-8, Math.min(8, (nextX / maxOffsetX) * 7)));
      rotateYRaw.set((nextX / maxOffsetX) * 12);
      rotateXRaw.set(-(nextY / maxOffsetY) * 10);
    }
  }

  function handleStageLeave() {
    setDodging(false);
    evadeXRaw.set(0);
    evadeYRaw.set(0);
    tiltZRaw.set(0);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }

  function handleCardLeave() {
    handleStageLeave();
    pxRaw.set(0);
    pyRaw.set(0);
    negPxRaw.set(0);
    negPyRaw.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleCardMove}
      onMouseLeave={handleCardLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className={`group relative overflow-hidden rounded-3xl border border-ink/[0.08] bg-surface shadow-[0_22px_60px_-34px_rgba(30,30,38,0.24)] ${
        variant === "about"
          ? "grid gap-0 lg:grid-cols-[440px_1fr]"
          : "mt-12 grid gap-0 md:grid-cols-[380px_1fr]"
      }`}
    >
      {/* Halo radial lavande dynamique suivant le curseur */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Arène interactive d'esquive du portrait */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMove}
        onMouseLeave={handleStageLeave}
        className={`relative z-10 flex items-center justify-center overflow-hidden bg-gradient-to-br from-mist/75 via-canvas to-surface p-6 select-none ${
          variant === "about"
            ? "min-h-[420px] lg:min-h-[480px] lg:border-r lg:border-ink/[0.06]"
            : "min-h-[380px] md:border-r md:border-ink/[0.06]"
        }`}
      >
        {/* Points de grille subtils dans l'arène */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(rgba(139,70,246,0.22) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        {/* Photo fuyante */}
        <motion.div
          ref={photoRef}
          style={{
            x: evadeX,
            y: evadeY,
            rotateZ: tiltZ,
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className={`pointer-events-none relative w-full overflow-hidden rounded-2xl border-2 border-white/90 bg-wash shadow-[0_24px_50px_-22px_rgba(109,40,217,0.42)] will-change-transform ${
            variant === "about"
              ? "aspect-[4/5] max-w-[235px]"
              : "aspect-[4/5] max-w-[215px]"
          }`}
        >
          <Image
            src={SITE.portraitPath}
            alt={SITE.founder}
            fill
            sizes="260px"
            className="object-cover object-top"
            draggable={false}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
          />

          <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-white">
            <div>
              <p className="text-[13px] font-semibold tracking-tight">
                {SITE.founder}
              </p>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/80">
                GABF GRAPHIKA
              </p>
            </div>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
              <Sparkles className="h-3 w-3" />
            </span>
          </div>
        </motion.div>

        {/* Satellite pill 1 — parallaxe avant */}
        <motion.div
          aria-hidden="true"
          style={{ x: px, y: py }}
          className="pointer-events-none absolute top-4 right-4 hidden items-center gap-1.5 rounded-full border border-white/80 bg-white/90 px-3 py-1 font-mono text-[10px] font-medium text-violet-deep shadow-[0_12px_26px_-12px_rgba(109,40,217,0.35)] backdrop-blur-md sm:inline-flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-violet" />
          47+ visuels
        </motion.div>

        {/* Satellite pill 2 — parallaxe opposée */}
        <motion.div
          aria-hidden="true"
          style={{ x: negPx, y: negPy }}
          className="pointer-events-none absolute top-4 left-4 hidden items-center gap-1.5 rounded-full border border-white/80 bg-ink/90 px-3 py-1 font-mono text-[10px] font-medium text-white shadow-[0_12px_26px_-12px_rgba(30,30,38,0.45)] backdrop-blur-md sm:inline-flex"
        >
          {String(WEB_PROJECTS.length).padStart(2, "0")} sites web IA
        </motion.div>

        {/* Indication ludique en bas de l'arène (desktop) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-md transition-colors duration-200 lg:inline-flex ${
            dodging
              ? "border-violet/40 bg-violet text-white shadow-sm"
              : "border-ink/[0.08] bg-white/80 text-faint"
          }`}
        >
          {dodging ? "Presque !" : "Essayez d'attraper la photo"}
        </span>
      </div>

      {/* Contenu */}
      <div className="relative z-10 flex flex-col justify-between p-6 sm:p-9 lg:p-10">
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
