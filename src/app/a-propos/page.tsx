import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { SITE, SKILLS, TOOLS } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = {
  title: "À propos",
  description:
    "Découvrez Fabius Gnedji, fondateur de GABF GRAPHIKA — designer graphique et créateur de sites web IA.",
};

export default function AProposPage() {
  return (
    <div className="editorial-grid-lines min-h-screen bg-canvas pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          as="h1"
          index="01"
          kicker="À propos"
          title="Fabius, créateur de"
          accent="GABF."
          subtitle="Le visuel comme premier contact : clair, exigeant, cohérent — c'est le fil directeur de toutes les créations GABF GRAPHIKA."
        />

        {/* Portrait & Histoire */}
        <div className="mt-12 grid gap-8 overflow-hidden rounded-3xl border border-ink/[0.08] bg-surface p-6 shadow-[0_18px_48px_-30px_rgba(30,30,38,0.2)] lg:grid-cols-[360px_1fr] lg:p-10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-wash">
            <Image
              src={SITE.portraitPath}
              alt={SITE.founder}
              fill
              sizes="(max-width: 1024px) 92vw, 360px"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                L&apos;envie de créer, la rigueur de livrer.
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-relaxed text-muted">
                <p>
                  GABF GRAPHIKA est né d&apos;une passion pour le design
                  graphique, découverte dès la fin de ma première année
                  d&apos;études en Génie Énergétique et Procédés. Ce qui a
                  commencé comme une expérimentation est rapidement devenu une
                  pratique exigeante : flyers, affiches, logos et identités
                  visuelles prennent forme pour des clients locaux et à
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

              {/* Table infos type adamperlis.com */}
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
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/projets" className="pill-cta">
                <span>Voir le travail</span>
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
        </div>

        {/* Compétences */}
        <section className="mt-20">
          <SectionHeading
            index="02"
            kicker="Savoir-faire"
            title="Compétences &"
            accent="outils."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((skill) => (
              <div
                key={skill.num}
                className="rounded-2xl border border-ink/[0.08] bg-surface p-6"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-faint">
                    {skill.num} /
                  </span>
                  <span className="font-mono text-xs font-medium text-violet-deep">
                    {skill.level}%
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {skill.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{skill.detail}</p>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-wash">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-deep via-violet to-lavender"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-ink/[0.08] bg-surface p-6 sm:p-8">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
              Outils utilisés au quotidien
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-ink/10 bg-canvas px-3.5 py-1.5 font-mono text-xs text-ink-soft"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
