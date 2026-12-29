import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/data";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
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

export function SiteFooter() {
  return (
    <footer className="relative border-t border-ink/[0.08] bg-surface">
      {/* Filet accent lavande centré */}
      <div
        aria-hidden="true"
        className="mx-auto h-px w-1/3"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #8b46f6 50%, transparent 100%)",
        }}
      />

      <div className="editorial-grid-lines">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Col 1 : Marque */}
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <Image
                  src={SITE.logoPath}
                  alt={SITE.brand}
                  width={34}
                  height={34}
                  className="rounded-full"
                />
                <span className="text-[15px] font-semibold tracking-tight text-ink">
                  GABF<span className="text-violet">.</span>GRAPHIKA
                </span>
              </Link>
              <p className="max-w-[26ch] text-sm leading-relaxed text-muted">
                {SITE.tagline} Des créations claires, exigeantes et orientées
                résultat depuis le Bénin.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink-soft transition-colors hover:border-violet/40 hover:bg-mist hover:text-violet-deep"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink-soft transition-colors hover:border-violet/40 hover:bg-mist hover:text-violet-deep"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  aria-label="Email"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink-soft transition-colors hover:border-violet/40 hover:bg-mist hover:text-violet-deep"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Col 2 : Navigation */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: "Accueil", href: "/" },
                  { label: "Projets", href: "/projets" },
                  { label: "Services", href: "/services" },
                  { label: "Tarifs 2026", href: "/tarifs" },
                  { label: "À propos", href: "/a-propos" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted transition-colors hover:text-violet-deep"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 : Activités */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                Disciplines
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/services#design-graphique"
                    className="text-muted transition-colors hover:text-violet-deep"
                  >
                    Design graphique
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#ai-web-creation"
                    className="text-muted transition-colors hover:text-violet-deep"
                  >
                    Création web IA
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projets"
                    className="text-muted transition-colors hover:text-violet-deep"
                  >
                    Catalogue & collections
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE.cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted transition-colors hover:text-violet-deep"
                  >
                    Télécharger le CV
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4 : Contact */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="transition-colors hover:text-violet-deep"
                  >
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[13px] transition-colors hover:text-violet-deep"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li>{SITE.location}</li>
                <li>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 font-mono text-[11px] text-violet-deep">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet" />
                    Disponible
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink/[0.08] pt-6 text-xs text-faint sm:flex-row sm:items-center">
            <p>© 2026 {SITE.brand} — Tous droits réservés.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/mentions-legales"
                className="transition-colors hover:text-ink"
              >
                Mentions légales
              </Link>
              <Link
                href="/confidentialite"
                className="transition-colors hover:text-ink"
              >
                Confidentialité
              </Link>
              <Link href="/cgv" className="transition-colors hover:text-ink">
                CGV
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
