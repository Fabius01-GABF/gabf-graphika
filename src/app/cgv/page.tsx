import { SITE } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = {
  title: "CGV",
};

export default function CgvPage() {
  return (
    <div className="editorial-grid-lines min-h-screen bg-canvas pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          kicker="Légal · Septembre 2026"
          title="Conditions Générales de"
          accent="Vente."
        />

        <div className="mt-10 space-y-6 rounded-3xl border border-ink/[0.08] bg-surface p-6 text-sm leading-relaxed text-ink-soft sm:p-9">
          <section>
            <h2 className="font-semibold text-ink">1. Devis & commande</h2>
            <p className="mt-2 text-muted">
              Les devis émis par {SITE.brand} sont valables 14 jours. La
              commande est confirmée à validation du brief et versement de
              l&apos;acompte convenu.
            </p>
          </section>
          <section>
            <h2 className="font-semibold text-ink">2. Paiement</h2>
            <p className="mt-2 text-muted">
              Les paiements s&apos;effectuent par Mobile Money (MTN / Moov) ou
              virement. Le solde est dû avant la livraison des fichiers finaux
              haute définition ou la mise en ligne définitive.
            </p>
          </section>
          <section>
            <h2 className="font-semibold text-ink">3. Révisions & droits</h2>
            <p className="mt-2 text-muted">
              Deux séries de révisions sont incluses par prestation design. Les
              droits d&apos;utilisation des créations livrées sont transférés au
              client dès règlement intégral.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
