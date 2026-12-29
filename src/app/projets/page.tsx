"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Images, Sparkles } from "lucide-react";
import { useState } from "react";
import {
  COLLECTIONS,
  GRAPHIC_CATEGORIES,
  GRAPHIC_WORKS,
  GraphicCategory,
  WEB_PROJECTS,
  WebProject,
} from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { LightboxModal, LightboxPayload } from "@/components/LightboxModal";
import { WebProjectModal } from "@/components/WebProjectModal";

export default function ProjetsPage() {
  const [filter, setFilter] = useState<"all" | GraphicCategory>("all");
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);
  const [selectedWeb, setSelectedWeb] = useState<WebProject | null>(null);

  const filtered =
    filter === "all"
      ? GRAPHIC_WORKS
      : GRAPHIC_WORKS.filter((item) => item.category === filter);

  return (
    <div className="editorial-grid-lines min-h-screen bg-canvas pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero Page */}
        <SectionHeading
          as="h1"
          index="01"
          kicker={`Portfolio · ${GRAPHIC_WORKS.length} visuels & ${WEB_PROJECTS.length} sites`}
          title="Travaux"
          accent="réalisés."
          subtitle="Flyers, affiches, identités visuelles, collections événementielles et plateformes web livrées en ligne."
        />

        {/* Filtres par catégorie (inspiration terminal-industries.com) */}
        <div
          role="tablist"
          aria-label="Filtrer les réalisations"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {GRAPHIC_CATEGORIES.map((cat) => {
            const count =
              cat.id === "all"
                ? GRAPHIC_WORKS.length
                : GRAPHIC_WORKS.filter((w) => w.category === cat.id).length;
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11.5px] uppercase tracking-[0.08em] transition-all ${
                  active
                    ? "bg-ink text-white shadow-sm"
                    : "border border-ink/10 bg-surface text-muted hover:border-violet/35 hover:text-violet-deep"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-wash text-faint"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grille des visuels */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((work, idx) => (
            <motion.button
              layout
              key={work.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.02, 0.2) }}
              onClick={() =>
                setLightbox({
                  title: work.title,
                  subtitle: `${work.categoryLabel} · ${work.year ?? "2026"}`,
                  images: filtered.map((w) => w.image),
                  index: idx,
                })
              }
              className="group flex flex-col text-left"
            >
              <div className="mat-frame relative aspect-[4/3] w-full overflow-hidden rounded-2xl p-3.5 transition-all duration-300 group-hover:border-violet/30 group-hover:shadow-[0_18px_40px_-24px_rgba(124,58,237,0.35)]">
                <div className="relative h-full w-full overflow-hidden rounded-lg shadow-[0_6px_18px_-10px_rgba(30,30,38,0.28)] transition-transform duration-500 group-hover:scale-[1.03]">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2 px-0.5">
                <div className="min-w-0">
                  <h2 className="truncate text-[15px] font-medium text-ink transition-colors group-hover:text-violet-deep">
                    {work.title}
                  </h2>
                  <p className="font-mono text-[11px] text-faint">
                    {work.categoryLabel}
                  </p>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-faint">
                  {work.year}
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Collections complètes */}
        <section className="mt-24 border-t border-ink/[0.08] pt-20">
          <SectionHeading
            index="02"
            kicker="Collections complètes"
            title="Séries &"
            accent="campagnes."
            subtitle="Cliquez sur une collection pour parcourir l'ensemble des déclinaisons et mockups en plein écran."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() =>
                  setLightbox({
                    title: col.title,
                    subtitle: col.subtitle,
                    images: col.images,
                    index: 0,
                  })
                }
                className="group overflow-hidden rounded-2xl border border-ink/[0.08] bg-surface text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/35 hover:shadow-[0_18px_40px_-24px_rgba(124,58,237,0.3)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-wash">
                  <Image
                    src={col.cover}
                    alt={col.title}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10.5px] text-white backdrop-blur-sm">
                    <Images className="h-3 w-3" />
                    {col.images.length} visuels
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-[16px] font-semibold tracking-tight text-ink group-hover:text-violet-deep">
                    {col.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{col.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Sites web en ligne */}
        <section id="web" className="mt-24 border-t border-ink/[0.08] pt-20">
          <SectionHeading
            index="03"
            kicker="AI Web Creation"
            title="Sites web"
            accent="en ligne."
            subtitle={`${WEB_PROJECTS.length} plateformes web livrées et accessibles directement en ligne.`}
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WEB_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-ink/[0.08] bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/35 hover:shadow-[0_18px_40px_-24px_rgba(124,58,237,0.3)]"
              >
                <div
                  className={`flex h-36 flex-col justify-between bg-gradient-to-br ${project.accent} p-4 text-white`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-white/80">
                      {project.index}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] backdrop-blur-xs">
                      <Globe className="h-3 w-3" />
                      En ligne
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    {project.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-violet-deep">
                      {project.category}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-ink/[0.06] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedWeb(project)}
                      className="text-[13px] font-medium text-ink hover:text-violet-deep"
                    >
                      Ce qui est inclus
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-mist px-3 py-1 font-mono text-[11px] font-medium text-violet-deep hover:bg-violet hover:text-white"
                    >
                      Ouvrir
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA bas de page */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 rounded-3xl border border-violet/20 bg-gradient-to-br from-mist via-surface to-canvas p-8 text-center sm:flex-row sm:text-left sm:p-10">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-violet-deep">
              <Sparkles className="h-3.5 w-3.5" />
              Votre prochain projet
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
              Un support ou un site à créer ?
            </h2>
          </div>
          <Link href="/contact" className="pill-cta shrink-0">
            <span>Contactez-moi</span>
            <span className="pill-badge">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>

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
    </div>
  );
}
