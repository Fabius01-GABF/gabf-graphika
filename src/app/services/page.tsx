import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  PROCESS_STEPS,
  SERVICES,
  buildWhatsAppLink,
} from "@/lib/data";
import { Crosshair, SectionHeading } from "@/components/SectionHeading";

export const metadata = {
  title: "Services",
  description:
    "Design graphique et création de sites web assistée par l'IA — des flyers à la mise en ligne.",
};

export default function ServicesPage() {
  return (
    <div className="editorial-grid-lines min-h-screen bg-canvas pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          as="h1"
          index="01"
          kicker="Services"
          title="Graphique ou web, toujours du"
          accent="sur-mesure."
          subtitle="Deux pôles complémentaires pour construire une présence visuelle forte, cohérente et professionnelle."
        />

        <div className="mt-14 space-y-10">
          {SERVICES.map((service) => (
            <section
              key={service.slug}
              id={service.slug}
              className="relative grid scroll-mt-28 gap-8 overflow-hidden rounded-3xl border border-ink/[0.08] bg-surface p-6 shadow-[0_18px_46px_-30px_rgba(30,30,38,0.22)] lg:grid-cols-[1.1fr_0.9fr] lg:p-10"
            >
              <Crosshair className="absolute top-4 left-4" />
              <Crosshair className="absolute top-4 right-4" />

              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-deep">
                      {service.kicker}
                    </span>
                    <span className="rounded-full bg-mist px-3 py-0.5 font-mono text-[11px] text-violet-deep">
                      Délai : {service.delay}
                    </span>
                  </div>

                  <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[15px] text-ink-soft"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mist text-violet-deep">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.08] pt-6">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">
                      Tarif d&apos;entrée
                    </p>
                    <p className="text-xl font-semibold text-ink">
                      {service.priceFrom}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link href="/tarifs" className="ghost-link text-sm">
                      Voir les tarifs
                    </Link>
                    <a
                      href={buildWhatsAppLink(
                        `Bonjour Fabius, je souhaite un devis pour : ${service.subtitle}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-cta"
                    >
                      <span>Demander un devis</span>
                      <span className="pill-badge">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mat-frame relative aspect-[4/3] overflow-hidden rounded-2xl p-3 lg:aspect-auto lg:min-h-[340px]">
                <div className="relative h-full w-full overflow-hidden rounded-xl shadow-md">
                  <Image
                    src={service.visual}
                    alt={service.subtitle}
                    fill
                    sizes="(max-width: 1024px) 92vw, 460px"
                    className="object-cover"
                  />
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Déroulement */}
        <section className="mt-24 border-t border-ink/[0.08] pt-20">
          <SectionHeading
            index="02"
            kicker="Le déroulement"
            title="Simple, clair,"
            accent="structuré."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-ink/[0.08] bg-surface p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-mist font-mono text-xs font-semibold text-violet-deep">
                  {step.num}
                </span>
                <h3 className="mt-4 font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-ink/[0.08] bg-surface p-7 sm:p-9">
            <div>
              <h3 className="text-xl font-semibold text-ink">
                Un besoin précis ? Obtenez un devis gratuit sous 24 h.
              </h3>
              <p className="mt-1 text-sm text-muted">
                Premier échange sans engagement via WhatsApp ou email.
              </p>
            </div>
            <Link href="/contact" className="ghost-link">
              Prendre contact
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
