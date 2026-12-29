"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Globe,
  Layers,
  MessageCircle,
  Plus,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import {
  FAQ_ITEMS,
  GRAPHIC_WORKS,
  PROCESS_STEPS,
  SERVICES,
  SITE,
  TESTIMONIALS,
  WEB_PROJECTS,
  WebProject,
  buildWhatsAppLink,
} from "@/lib/data";
import { LavenderMosaic, SparkleMark } from "@/components/LavenderMosaic";
import { Crosshair, SectionHeading } from "@/components/SectionHeading";
import { LightboxModal, LightboxPayload } from "@/components/LightboxModal";
import { WebProjectModal } from "@/components/WebProjectModal";

export function HomeShowcase() {
  const [showcaseTab, setShowcaseTab] = useState<"design" | "web">("design");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);
  const [selectedWeb, setSelectedWeb] = useState<WebProject | null>(null);

  const featuredWorks = GRAPHIC_WORKS.filter((w) => w.featured);

  return (
    <>
      {/* ══════════════════════════════════════════════════════
          HERO — Direction Lavande Givrée + Grille Architecturale
         ══════════════════════════════════════════════════════ */}
      <section className="relative min-h-[96svh] overflow-hidden border-b border-ink/[0.06] bg-canvas pt-28 pb-16 sm:pt-32 sm:pb-20">
        {/* Grille verticale fine */}
        <div
          aria-hidden="true"
          className="editorial-grid-lines pointer-events-none absolute inset-0"
        />

        {/* Mosaïque 3D en verre dépoli lavande (signature image jointe) */}
        <LavenderMosaic variant="hero" />

        <div className="relative z-10 mx-auto flex min-h-[calc(96svh-12rem)] max-w-6xl flex-col justify-between px-5 sm:px-8">
          {/* Ligne supérieure : Kickers + Badge dispo */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-0.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
            >
              <span className="font-medium text-ink">GABF GRAPHIKA</span>
              <span>Studio design & web IA</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-3.5 py-1.5 font-mono text-[11px] text-ink-soft shadow-xs backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet" />
              </span>
              <span>Disponible · {SITE.location}</span>
            </motion.div>
          </div>

          {/* Centre : Titre éditorial géant inspiré de l'image jointe */}
          <div className="my-12 sm:my-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-4xl"
            >
              <h1 className="text-[clamp(2.9rem,8.4vw,6.8rem)] font-bold leading-[0.94] tracking-[-0.045em]">
                <span className="inline-flex items-start gap-2 text-ink-gradient">
                  Design
                  <SparkleMark className="mt-1 h-7 w-7 sm:mt-2 sm:h-10 sm:w-10" />
                </span>
                <br />
                <span className="text-violet-gradient">Graphique</span>
                <span className="ml-3 inline-block align-middle font-mono text-[clamp(0.72rem,1.2vw,0.92rem)] font-medium uppercase tracking-[0.16em] text-violet-deep/80 sm:ml-5">
                  × Création
                  <br />
                  Web IA
                </span>
              </h1>
            </motion.div>
          </div>

          {/* Ligne inférieure : Pitch + CTAs à gauche / Table stats (adamperlis.com) à droite */}
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-lg rounded-3xl border border-white/70 bg-white/60 p-5 shadow-[0_12px_40px_-20px_rgba(30,30,38,0.16)] backdrop-blur-md sm:p-6"
            >
              <p className="text-[15.5px] leading-relaxed text-ink-soft">
                Par <strong className="font-semibold text-ink">{SITE.founder}</strong> —
                des visuels qui marquent et des sites web qui convertissent :
                logos, flyers, identités visuelles, landing pages et vitrines
                livrés en ligne.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="pill-cta">
                  <span>Démarrer un projet</span>
                  <span className="pill-badge">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link href="/projets" className="ghost-link">
                  Voir les réalisations
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>

            {/* Grille stat type adamperlis.com */}
            <motion.dl
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/75 bg-ink/[0.06] shadow-[0_14px_38px_-22px_rgba(109,40,217,0.3)] backdrop-blur-md"
            >
              {[
                { label: "Projets graphiques", value: "40+" },
                { label: "Sites web en ligne", value: String(WEB_PROJECTS.length) },
                { label: "Délai moyen print", value: "48h" },
                { label: "Années d'expérience", value: "2+" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/78 px-4 py-3.5 backdrop-blur-sm"
                >
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          01 — TRAVAUX SÉLECTIONNÉS (Tabs Design / Web IA)
         ══════════════════════════════════════════════════════ */}
      <section className="editorial-grid-lines relative border-b border-ink/[0.06] bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              index="01"
              kicker="Travaux sélectionnés"
              title="Des projets"
              accent="qui marquent."
              subtitle="Une sélection entre direction artistique, supports print et sites web livrés en ligne."
            />

            {/* Switch pill interactif (inspiration miss-mister-enset.com) */}
            <div
              role="tablist"
              aria-label="Filtrer les réalisations"
              className="inline-flex w-fit items-center rounded-full border border-ink/10 bg-canvas p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === "design"}
                onClick={() => setShowcaseTab("design")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
                  showcaseTab === "design"
                    ? "bg-ink text-white shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Design graphique
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === "web"}
                onClick={() => setShowcaseTab("web")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
                  showcaseTab === "web"
                    ? "bg-violet text-white shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                Sites web IA
              </button>
            </div>
          </div>

          <div className="mt-12">
            <AnimatePresence mode="wait">
              {showcaseTab === "design" ? (
                <motion.div
                  key="design-grid"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {featuredWorks.map((work, idx) => (
                    <button
                      key={work.id}
                      type="button"
                      onClick={() =>
                        setLightbox({
                          title: work.title,
                          subtitle: `${work.categoryLabel} · ${work.year ?? "2026"}`,
                          images: featuredWorks.map((w) => w.image),
                          index: idx,
                        })
                      }
                      className="group flex flex-col text-left"
                    >
                      {/* Cadre .mat inspiré d'adamperlis.com */}
                      <div className="mat-frame relative aspect-[4/3] w-full overflow-hidden rounded-2xl p-4 transition-all duration-300 group-hover:border-violet/30 group-hover:shadow-[0_18px_40px_-24px_rgba(124,58,237,0.35)]">
                        <div className="relative h-full w-full overflow-hidden rounded-lg shadow-[0_8px_22px_-12px_rgba(30,30,38,0.28)] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                          <Image
                            src={work.image}
                            alt={work.title}
                            fill
                            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                            className="object-cover"
                          />
                        </div>
                      </div>

                      <div className="mt-3.5 flex items-baseline justify-between gap-3 px-0.5">
                        <div>
                          <h3 className="text-[15.5px] font-medium tracking-tight text-ink transition-colors group-hover:text-violet-deep">
                            {work.title}
                          </h3>
                          <p className="mt-0.5 font-mono text-[11px] text-faint">
                            {work.categoryLabel}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] tabular-nums text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-violet">
                          ↗
                        </span>
                      </div>
                    </button>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="web-grid"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {WEB_PROJECTS.map((project) => (
                    <article
                      key={project.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-ink/[0.08] bg-canvas transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/35 hover:shadow-[0_18px_42px_-24px_rgba(124,58,237,0.35)]"
                    >
                      {/* Mini fenêtre navigateur éditoriale */}
                      <div
                        className={`relative flex h-40 flex-col justify-between bg-gradient-to-br ${project.accent} p-4 text-white`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-white/55" />
                            <span className="h-2 w-2 rounded-full bg-white/40" />
                            <span className="h-2 w-2 rounded-full bg-white/25" />
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] backdrop-blur-xs">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                            En ligne
                          </span>
                        </div>
                        <div>
                          <span className="font-mono text-[11px] text-white/75">
                            {project.index}
                          </span>
                          <h3 className="text-xl font-semibold tracking-tight">
                            {project.title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-violet-deep">
                            {project.category}
                          </p>
                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-ink/[0.06] pt-4">
                          <button
                            type="button"
                            onClick={() => setSelectedWeb(project)}
                            className="text-[13px] font-medium text-ink transition-colors hover:text-violet-deep"
                          >
                            Détails & inclus
                          </button>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-mist px-3 py-1 font-mono text-[11px] font-medium text-violet-deep transition-colors hover:bg-violet hover:text-white"
                          >
                            Visiter
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-center">
            <Link href="/projets" className="pill-cta">
              <span>Explorer tout le portfolio</span>
              <span className="pill-badge">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          02 — DEUX MÉTIERS, UNE MÊME RÈGLE : SIMPLIFIER
         ══════════════════════════════════════════════════════ */}
      <section className="editorial-grid-lines relative border-b border-ink/[0.06] bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            index="02"
            kicker="Disciplines"
            title="Deux métiers, une même règle :"
            accent="simplifier."
            subtitle="Design graphique sur mesure ou site web livré en ligne — la même exigence de clarté et de cohérence."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-ink/[0.08] bg-surface p-6 shadow-[0_14px_40px_-28px_rgba(30,30,38,0.2)] sm:p-8"
              >
                <Crosshair className="absolute top-3.5 left-3.5" />
                <Crosshair className="absolute top-3.5 right-3.5" />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-deep">
                      {service.kicker}
                    </span>
                    <span className="rounded-full bg-mist px-2.5 py-1 font-mono text-[11px] text-violet-deep">
                      {service.delay}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.9rem]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                    {service.description}
                  </p>

                  {/* Aperçu visuel cadré */}
                  <div className="mat-frame relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl p-2.5">
                    <div className="relative h-full w-full overflow-hidden rounded-xl">
                      <Image
                        src={service.visual}
                        alt={service.subtitle}
                        fill
                        sizes="(max-width: 1024px) 92vw, 520px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink-soft"
                      >
                        <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-mist text-violet-deep">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.08] pt-5">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">
                      Tarif d&apos;entrée
                    </p>
                    <p className="text-lg font-semibold text-ink">
                      {service.priceFrom}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/services#${service.slug}`}
                      className="ghost-link text-[13px]"
                    >
                      Détails
                    </Link>
                    <a
                      href={buildWhatsAppLink(
                        `Bonjour Fabius, je suis intéressé par votre service ${service.subtitle}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-violet-deep"
                    >
                      Discuter
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          03 — ILS PARLENT DE NOUS (Témoignages interactifs)
         ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-ink/[0.06] bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            index="03"
            kicker="Ils en parlent"
            title="Des retours"
            accent="authentiques."
            align="center"
          />

          <div className="mx-auto mt-12 max-w-3xl">
            <div className="relative overflow-hidden rounded-3xl border border-violet/15 bg-gradient-to-br from-mist/70 via-surface to-canvas p-8 text-center shadow-[0_20px_50px_-30px_rgba(124,58,237,0.3)] sm:p-12">
              <Sparkles className="mx-auto h-5 w-5 text-violet" />
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={TESTIMONIALS[activeTestimonial].id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5"
                >
                  <p className="text-[clamp(1.4rem,3vw,2.2rem)] font-medium leading-[1.25] tracking-[-0.025em] text-ink">
                    « {TESTIMONIALS[activeTestimonial].quote} »
                  </p>
                  <footer className="mt-6 flex flex-col items-center gap-1">
                    <span className="text-sm font-medium text-violet-deep">
                      {TESTIMONIALS[activeTestimonial].context}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
                      {TESTIMONIALS[activeTestimonial].tag}
                    </span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                    activeTestimonial === idx
                      ? "bg-ink text-white shadow-xs"
                      : "border border-ink/10 bg-canvas text-muted hover:border-violet/35 hover:text-violet-deep"
                  }`}
                >
                  {t.id} · {t.tag.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          04 — MÉTHODE & CARTE CRÉATEUR DIRECTE (gajone.dev)
         ══════════════════════════════════════════════════════ */}
      <section className="editorial-grid-lines relative border-b border-ink/[0.06] bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            index="04"
            kicker="Méthode"
            title="Comment je travaille,"
            accent="sans détour."
          />

          {/* Timeline 5 étapes */}
          <div className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="relative flex flex-col justify-between rounded-2xl border border-ink/[0.08] bg-surface p-5 transition-colors hover:border-violet/30"
              >
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-mist font-mono text-[12px] font-semibold text-violet-deep">
                    {step.num}
                  </span>
                  <h3 className="mt-4 text-[16px] font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Carte directe avec portrait réel */}
          <div className="mt-12 grid overflow-hidden rounded-3xl border border-ink/[0.08] bg-surface shadow-[0_18px_50px_-30px_rgba(30,30,38,0.22)] md:grid-cols-[300px_1fr]">
            <div className="relative aspect-[4/4] md:aspect-auto">
              <Image
                src={SITE.portraitPath}
                alt={SITE.founder}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-deep">
                  Interlocuteur unique
                </span>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                  Vous échangez directement avec moi.
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                  Étudiant en Génie Énergétique & Procédés à l&apos;ENSGEP /
                  UNSTIM et passionné de design depuis 2024, j&apos;accompagne
                  chaque projet de l&apos;idée initiale jusqu&apos;à la
                  livraison finale.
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
                      className="flex items-center gap-2 text-sm text-ink-soft"
                    >
                      <Check className="h-4 w-4 text-violet" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/a-propos" className="pill-cta">
                  <span>Mon parcours</span>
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
                  Télécharger le CV
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          05 — FAQ (Accordéons natifs <details>)
         ══════════════════════════════════════════════════════ */}
      <section className="relative border-b border-ink/[0.06] bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                index="05"
                kicker="FAQ"
                title="Questions"
                accent="fréquentes."
                subtitle="Commande, délais, paiement Mobile Money, révisions et formats de fichiers — tout est clair."
              />
              <div className="mt-6">
                <Link href="/tarifs" className="ghost-link">
                  Voir la grille tarifaire 2026
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-ink/[0.08] rounded-3xl border border-ink/[0.08] bg-canvas px-5 sm:px-7">
              {FAQ_ITEMS.map((item) => (
                <details key={item.num} className="faq-item group py-5">
                  <summary className="flex items-center justify-between gap-4 text-left">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] tabular-nums text-faint">
                        {item.num}
                      </span>
                      <span className="text-[15.5px] font-medium text-ink transition-colors group-hover:text-violet-deep">
                        {item.question}
                      </span>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-surface text-ink transition-all duration-300 group-open:rotate-45 group-open:border-violet group-open:bg-violet group-open:text-white">
                      <Plus className="h-4 w-4" />
                    </span>
                  </summary>
                  <p className="mt-3 pl-7 text-sm leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          06 — FINALE CTA AVEC MOSAÏQUE LAVANDE
         ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-canvas py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="editorial-grid-lines pointer-events-none absolute inset-0"
        />
        <LavenderMosaic variant="finale" />

        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-violet-deep backdrop-blur-md">
            <SparkleMark className="h-3.5 w-3.5" />
            Votre projet
          </div>

          <h2 className="mt-6 text-[clamp(2.4rem,6.5vw,5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-ink">
            Un projet créatif ?
            <br />
            <span className="text-violet-gradient">Parlons-en.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-[16px] leading-relaxed text-ink-soft">
            Le premier échange est gratuit, sans engagement, et je vous réponds
            sous 24 h avec une proposition claire.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildWhatsAppLink(
                "Bonjour Fabius, j'ai un projet à vous confier (GABF GRAPHIKA)."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-cta"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Discuter sur WhatsApp
              </span>
              <span className="pill-badge">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-white/80 px-5 py-3 text-sm font-medium text-ink backdrop-blur-md transition-colors hover:border-violet/40 hover:text-violet-deep"
            >
              Décrire mon projet
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Modals globaux */}
      <LightboxModal
        payload={lightbox}
        onClose={() => setLightbox(null)}
        onNavigate={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
      <WebProjectModal
        project={selectedWeb}
        onClose={() => setSelectedWeb(null)}
      />
    </>
  );
}
