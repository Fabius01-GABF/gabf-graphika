"use client";

import { ArrowUpRight, Mail, MessageCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { SITE, buildWhatsAppLink } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState("Design graphique (flyer, affiche, pack)");
  const [budget, setBudget] = useState("À définir ensemble");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const composed = [
      `Bonjour Fabius (GABF GRAPHIKA),`,
      name ? `Je suis ${name}.` : "",
      `Type de projet : ${projectType}.`,
      `Budget indicatif : ${budget}.`,
      message ? `\nDétails :\n${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppLink(composed), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="editorial-grid-lines min-h-screen bg-canvas pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          as="h1"
          index="01"
          kicker="Contact"
          title="Parlons de votre"
          accent="projet."
          subtitle="Le premier échange est gratuit, sans engagement, et je réponds sous 24 h."
        />

        {/* Grand lien email direct */}
        <a
          href={`mailto:${SITE.email}`}
          className="group mt-10 inline-flex max-w-full flex-wrap items-center gap-3 text-[clamp(1.25rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-ink break-all transition-colors hover:text-violet-deep sm:break-normal"
        >
          <span>{SITE.email}</span>
          <ArrowUpRight className="h-7 w-7 text-violet transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Cartes réseaux */}
          <div className="space-y-4">
            {[
              {
                label: "WhatsApp",
                value: SITE.phoneDisplay,
                hint: "Réponse la plus rapide",
                href: SITE.whatsappUrl,
                icon: MessageCircle,
              },
              {
                label: "Instagram",
                value: SITE.instagramHandle,
                hint: "Coulisses & dernières créations",
                href: SITE.instagramUrl,
                icon: InstagramIcon,
              },
              {
                label: "Facebook",
                value: SITE.facebookHandle,
                hint: "Actualités & réalisations",
                href: SITE.facebookUrl,
                icon: Mail,
              },
            ].map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-ink/[0.08] bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-violet/35 hover:shadow-[0_14px_34px_-24px_rgba(124,58,237,0.35)]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mist text-violet-deep transition-colors group-hover:bg-violet group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-faint">
                        {channel.label}
                      </p>
                      <p className="text-[15.5px] font-semibold text-ink">
                        {channel.value}
                      </p>
                      <p className="text-xs text-muted">{channel.hint}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet" />
                </a>
              );
            })}
          </div>

          {/* Formulaire brief qui ouvre WhatsApp pré-rempli */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-violet/20 bg-surface p-6 shadow-[0_22px_50px_-30px_rgba(124,58,237,0.28)] sm:p-8"
          >
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              Décrivez votre besoin
            </h2>
            <p className="mt-1 text-sm text-muted">
              À l&apos;envoi, votre message s&apos;ouvre directement prêt sur
              WhatsApp.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                >
                  Nom / Marque
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex. : Studio Kora"
                  className="w-full rounded-xl border border-ink/10 bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-violet"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="type"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                  >
                    Type de projet
                  </label>
                  <select
                    id="type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full rounded-xl border border-ink/10 bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-violet"
                  >
                    <option>Design graphique (flyer, affiche, pack)</option>
                    <option>Pack événementiel (bâche, kakémono, badges)</option>
                    <option>Visuels réseaux sociaux</option>
                    <option>Landing page / Site vitrine IA</option>
                    <option>Maintenance web</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                  >
                    Budget indicatif
                  </label>
                  <select
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-xl border border-ink/10 bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-violet"
                  >
                    <option>À définir ensemble</option>
                    <option>5 000 – 25 000 FCFA</option>
                    <option>25 000 – 75 000 FCFA</option>
                    <option>75 000 – 150 000 FCFA</option>
                    <option>+150 000 FCFA</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                >
                  Détails du projet
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Parlez-moi de votre objectif, vos délais, vos inspirations…"
                  className="w-full resize-none rounded-xl border border-ink/10 bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-violet"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <a href={`mailto:${SITE.email}`} className="ghost-link text-sm">
                Préférer l&apos;email
              </a>
              <button type="submit" className="pill-cta cursor-pointer">
                <span className="inline-flex items-center gap-2">
                  <Send className="h-3.5 w-3.5" />
                  Envoyer sur WhatsApp
                </span>
                <span className="pill-badge">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
