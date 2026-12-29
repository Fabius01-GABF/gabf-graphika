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
 * - La photo conserve SA GRANDE TAILLE d'origine (300px home / 360px about)
 * - Sur desktop, quand le curseur s'approche dans la zone de la section,
 *   la photo fuit dynamiquement sur une large amplitude sans jamais se laisser attraper.
 * - Sur mobile, la photo reste parfaitement cadrée sans aucun débordement.
 */
export function CreatorSpotlight({
  variant = "home",
}: {
  variant?: "home" | "about";
}) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const [dodging, setDodging] = useState(false);

  // Halo radial lavande suivant le curseur
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, rgba(139, 70, 246, 0.14), rgba(194, 153, 253, 0.05) 45%, transparent 72%)`;

  // Esquive large amplitude sur desktop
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

  const evadeX = useSpring(evadeXRaw, { stiffness: 280, damping: 20, mass: 0.6 });
  const evadeY = useSpring(evadeYRaw, { stiffness: 280, damping: 20, mass: 0.6 });
  const tiltZ = useSpring(tiltZRaw, { stiffness: 220, damping: 18 });
  const rotateX = useSpring(rotateXRaw, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 180, damping: 22 });

  const px = useSpring(pxRaw, { stiffness: 160, damping: 22 });
  const py = useSpring(pyRaw, { stiffness: 160, damping: 22 });
  const negPx = useSpring(negPxRaw, { stiffness: 160, damping: 22 });
  const negPy = useSpring(negPyRaw, { stiffness: 160, damping: 22 });

  function handleZoneMove(e: MouseEvent<HTMLDivElement>) {
    // Désactive la fuite sur les petits écrans tactiles
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;

    const zone = zoneRef.current;
    const photo = photoRef.current;
    if (!zone || !photo) return;

    const zRect = zone.getBoundingClientRect();
    const pRect = photo.getBoundingClientRect();

    // Halo spotlight
    mouseX.set(e.clientX - zRect.left);
    mouseY.set(e.clientY - zRect.top);

    const nx = (e.clientX - zRect.left) / zRect.width - 0.5;
    const ny = (e.clientY - zRect.top) / zRect.height - 0.5;
    pxRaw.set(nx * 20);
    pyRaw.set(ny * 14);
    negPxRaw.set(-nx * 16);
    negPyRaw.set(-ny * 12);

    // Centre actuel de la photo (avec son décalage courant)
    const curCenterX = pRect.left + pRect.width / 2;
    const curCenterY = pRect.top + pRect.height / 2;

    let dx = curCenterX - e.clientX;
    let dy = curCenterY - e.clientY;
    let dist = Math.hypot(dx, dy);

    // Rayon large pour fuir avant que le curseur ne la touche
    const evadeRadius = Math.max(pRect.width, pRect.height) * 0.68;

    // Large amplitude dans la section (sans sortir de la largeur de l'écran)
    const maxOffsetX = Math.min(340, zRect.width * 0.42);
    const maxOffsetY = 140;

    if (dist < evadeRadius) {
      setDodging(true);
      if (dist < 1) {
        dx = 1;
        dy = -0.5;
        dist = Math.hypot(dx, dy);
      }

      const ux = dx / dist;
      const uy = dy / dist;
      const push = (evadeRadius - dist) * 0.95 + 65;

      let nextX = evadeXRaw.get() + ux * push;
      let nextY = evadeYRaw.get() + uy * push;

      // Si bloquée contre un bord, saute à l'opposé du curseur dans la section
      if (nextX > maxOffsetX || nextX < -maxOffsetX) {
        nextX = e.clientX < zRect.left + zRect.width / 2 ? maxOffsetX * 0.85 : -maxOffsetX * 0.35;
      }
      if (nextY > maxOffsetY || nextY < -maxOffsetY) {
        nextY = e.clientY < zRect.top + zRect.height / 2 ? maxOffsetY * 0.8 : -maxOffsetY * 0.8;
      }

      nextX = Math.max(-maxOffsetX * 0.4, Math.min(maxOffsetX, nextX));
      nextY = Math.max(-maxOffsetY, Math.min(maxOffsetY, nextY));

      evadeXRaw.set(nextX);
      evadeYRaw.set(nextY);
      tiltZRaw.set(Math.max(-9, Math.min(9, (nextX / maxOffsetX) * 7)));
      rotateYRaw.set((nextX / maxOffsetX) * 14);
      rotateXRaw.set(-(nextY / maxOffsetY) * 10);
    }
  }

  function handleZoneLeave() {
    setDodging(false);
    evadeXRaw.set(0);
    evadeYRaw.set(0);
    tiltZRaw.set(0);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    pxRaw.set(0);
    pyRaw.set(0);
    negPxRaw.set(0);
    negPyRaw.set(0);
  }

  return (
    <motion.div
      ref={zoneRef}
      onMouseMove={handleZoneMove}
      onMouseLeave={handleZoneLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className={`group relative overflow-visible rounded-3xl border border-ink/[0.08] bg-surface shadow-[0_22px_60px_-34px_rgba(30,30,38,0.24)] ${
        variant === "about"
          ? "grid gap-8 p-5 sm:p-8 lg:grid-cols-[360px_1fr] lg:p-10"
          : "mt-12 grid gap-0 md:grid-cols-[320px_1fr]"
      }`}
    >
      {/* Halo radial lavande contenu aux coins de la carte */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Portrait GRANDE TAILLE qui fuit librement le curseur dans la section */}
      <div
        className={`relative z-30 flex items-center justify-center ${
          variant === "about" ? "" : "p-5 md:p-6"
        }`}
      >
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
          className={`pointer-events-none relative w-full overflow-hidden rounded-2xl border-2 border-white bg-wash shadow-[0_26px_54px_-22px_rgba(109,40,217,0.45)] will-change-transform ${
            variant === "about"
              ? "aspect-[4/5]"
              : "aspect-[4/5] max-w-[300px] md:max-w-none"
          }`}
        >
          <Image
            src={SITE.portraitPath}
            alt={SITE.founder}
            fill
            sizes="(max-width: 768px) 92vw, 360px"
            className="object-cover object-top"
            draggable={false}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
          />

          <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between text-white">
            <div>
              <p className="text-sm font-semibold tracking-tight">
                {SITE.founder}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/85">
                GABF GRAPHIKA
              </p>
            </div>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
          </div>
        </motion.div>

        {/* Satellite pill 1 */}
        <motion.div
          aria-hidden="true"
          style={{ x: px, y: py }}
          className="pointer-events-none absolute -top-2 right-2 z-20 hidden items-center gap-1.5 rounded-full border border-white/80 bg-white/92 px-3 py-1 font-mono text-[10.5px] font-medium text-violet-deep shadow-[0_12px_26px_-12px_rgba(109,40,217,0.35)] backdrop-blur-md sm:inline-flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-violet" />
          47+ visuels
        </motion.div>

        {/* Satellite pill 2 */}
        <motion.div
          aria-hidden="true"
          style={{ x: negPx, y: negPy }}
          className="pointer-events-none absolute -bottom-2 left-2 z-20 hidden items-center gap-1.5 rounded-full border border-white/80 bg-ink/90 px-3 py-1 font-mono text-[10.5px] font-medium text-white shadow-[0_12px_26px_-12px_rgba(30,30,38,0.45)] backdrop-blur-md sm:inline-flex"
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
              <div className="mb-3 hidden items-center gap-2 lg:inline-flex">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                    dodging
                      ? "border-violet/40 bg-violet text-white"
                      : "border-ink/[0.08] bg-canvas text-faint"
                  }`}
                >
                  {dodging ? "Presque attrapé !" : "Essayez d'attraper la photo"}
                </span>
              </div>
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
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-deep">
                  Interlocuteur unique
                </span>
                <span
                  className={`hidden rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] transition-colors lg:inline-flex ${
                    dodging
                      ? "border-violet/40 bg-violet text-white"
                      : "border-ink/[0.08] bg-canvas text-faint"
                  }`}
                >
                  {dodging ? "Presque !" : "Chassez la photo"}
                </span>
              </div>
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
