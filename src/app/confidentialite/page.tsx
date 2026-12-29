import { SITE } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = {
  title: "Confidentialité",
};

export default function ConfidentialitePage() {
  return (
    <div className="editorial-grid-lines min-h-screen bg-canvas pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          kicker="Légal · Septembre 2026"
          title="Politique de"
          accent="confidentialité."
        />

        <div className="mt-10 space-y-6 rounded-3xl border border-ink/[0.08] bg-surface p-6 text-sm leading-relaxed text-ink-soft sm:p-9">
          <section>
            <h2 className="font-semibold text-ink">1. Collecte des données</h2>
            <p className="mt-2 text-muted">
              Les informations transmises volontairement lors d&apos;une prise
              de contact (nom, email, WhatsApp, description du projet) sont
              utilisées uniquement pour répondre à votre demande et établir un
              devis.
            </p>
          </section>
          <section>
            <h2 className="font-semibold text-ink">2. Conservation & droits</h2>
            <p className="mt-2 text-muted">
              Conformément à la loi béninoise n°2017-20 portant code du
              numérique et aux principes de protection des données, vous pouvez
              demander l&apos;accès, la rectification ou la suppression de vos
              données à l&apos;adresse : {SITE.email}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
