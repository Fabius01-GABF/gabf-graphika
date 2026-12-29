import { SITE } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = {
  title: "Mentions légales",
};

export default function MentionsLegalesPage() {
  return (
    <div className="editorial-grid-lines min-h-screen bg-canvas pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          kicker="Légal · Septembre 2026"
          title="Mentions"
          accent="légales."
        />

        <div className="mt-10 space-y-6 rounded-3xl border border-ink/[0.08] bg-surface p-6 text-sm leading-relaxed text-ink-soft sm:p-9">
          <section>
            <h2 className="font-semibold text-ink">1. Éditeur du site</h2>
            <p className="mt-2 text-muted">
              {SITE.brand}, représenté par {SITE.founder} ({SITE.role}).<br />
              Localisation : {SITE.location}.<br />
              Email : {SITE.email} · WhatsApp : {SITE.phoneDisplay}.<br />
              RCCM et IFU : disponibles sur demande.
            </p>
          </section>
          <section>
            <h2 className="font-semibold text-ink">2. Hébergement</h2>
            <p className="mt-2 text-muted">
              Ce site est hébergé par Vercel Inc., 340 S Lemon Ave #4133,
              Walnut, CA 91789, USA.
            </p>
          </section>
          <section>
            <h2 className="font-semibold text-ink">3. Propriété intellectuelle</h2>
            <p className="mt-2 text-muted">
              L&apos;ensemble des créations graphiques, textes, visuels et
              éléments de code présentés sur ce site sont la propriété exclusive
              de {SITE.brand}, sauf mention contraire.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
