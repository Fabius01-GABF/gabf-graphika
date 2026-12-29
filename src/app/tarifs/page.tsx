"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import {
  PRICING_CATEGORIES,
  PRICING_ITEMS,
  PricingCategory,
  buildWhatsAppLink,
} from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export default function TarifsPage() {
  const [filter, setFilter] = useState<"all" | PricingCategory>("all");

  const items =
    filter === "all"
      ? PRICING_ITEMS
      : PRICING_ITEMS.filter((i) => i.category === filter);

  return (
    <div className="editorial-grid-lines min-h-screen bg-canvas pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          as="h1"
          index="01"
          kicker="Services & Tarifs — 2026"
          title="Créations visuelles"
          accent="pro."
          subtitle="Des tarifs transparents en FCFA, pensés pour les entrepreneurs, associations, événements et marques ambitieuses."
        />

        {/* Deux offres d'entrée */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-ink/[0.08] bg-surface p-7 shadow-[0_14px_38px_-26px_rgba(30,30,38,0.2)]">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-deep">
              01 / Design graphique
            </span>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
              Votre identité, prête à imprimer.
            </h2>
            <p className="mt-4 text-3xl font-bold tracking-tight text-ink">
              5 000 FCFA{" "}
              <span className="text-sm font-normal text-muted">
                à partir de
              </span>
            </p>
            <ul className="mt-5 space-y-2 text-sm text-ink-soft">
              {[
                "Délai moyen 48–72 h",
                "2 séries de révisions incluses",
                "Fichiers HD print & digital",
              ].map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-violet" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-violet/30 bg-gradient-to-br from-violet-deep via-violet to-violet-bright p-7 text-white shadow-[0_22px_50px_-24px_rgba(124,58,237,0.55)]">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
              02 / AI Web Creation
            </span>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              Votre site, livré en ligne.
            </h2>
            <p className="mt-4 text-3xl font-bold tracking-tight">
              75 000 FCFA{" "}
              <span className="text-sm font-normal text-white/80">
                à partir de
              </span>
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/95">
              {[
                "Délai moyen 5–10 jours",
                "2 séries de révisions incluses",
                "Design responsive & mise en ligne incluse",
              ].map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-lilac" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Catalogue filtrable des 19 prestations */}
        <section className="mt-20">
          <div className="flex flex-wrap items-center gap-2">
            {PRICING_CATEGORIES.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  className={`rounded-full px-4 py-2 font-mono text-[11.5px] uppercase tracking-[0.08em] transition-all ${
                    active
                      ? "bg-ink text-white shadow-sm"
                      : "border border-ink/10 bg-surface text-muted hover:border-violet/35 hover:text-violet-deep"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div
                key={item.num}
                className="group flex flex-col justify-between rounded-2xl border border-ink/[0.08] bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/35 hover:shadow-[0_16px_38px_-24px_rgba(124,58,237,0.3)]"
              >
                <div>
                  <span className="font-mono text-[11px] tabular-nums text-faint">
                    {item.num} /
                  </span>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink group-hover:text-violet-deep">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between gap-3 border-t border-ink/[0.06] pt-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                      {item.custom ? "Tarification" : "À partir de"}
                    </p>
                    <p
                      className={`text-base font-semibold ${
                        item.custom ? "text-violet-deep" : "text-ink"
                      }`}
                    >
                      {item.price}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppLink(
                      `Bonjour Fabius, je souhaite commander : ${item.name} (${item.price}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-mist px-3 py-1.5 font-mono text-[11px] font-medium text-violet-deep transition-colors hover:bg-violet hover:text-white"
                  >
                    Commander
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
