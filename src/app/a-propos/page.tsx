import { SKILLS, TOOLS } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { CreatorSpotlight } from "@/components/CreatorSpotlight";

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

        {/* Portrait & Histoire avec animation interactive 3D + Spotlight */}
        <div className="mt-12">
          <CreatorSpotlight variant="about" />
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
