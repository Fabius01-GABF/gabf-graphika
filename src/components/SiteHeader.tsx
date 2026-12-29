"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE } from "@/lib/data";

const NAV_LINKS = [
  { num: "01", href: "/", label: "Accueil" },
  { num: "02", href: "/projets", label: "Projets" },
  { num: "03", href: "/services", label: "Services" },
  { num: "04", href: "/tarifs", label: "Tarifs" },
  { num: "05", href: "/a-propos", label: "À propos" },
  { num: "06", href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Fine barre de progression lavande au sommet (inspiration miss-mister-enset.com) */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left"
        style={{
          scaleX: progress,
          background:
            "linear-gradient(90deg, #6d28d9 0%, #8b46f6 50%, #c299fd 100%)",
        }}
      />

      {/* Header flottant en pilule translucide (inspiration adamperlis.com + terminal-industries.com) */}
      <header className="fixed inset-x-0 top-3.5 z-50 flex justify-center px-4 sm:top-5">
        <div
          className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-2.5 py-2 transition-all duration-300 ${
            scrolled
              ? "border-ink/10 bg-white/82 shadow-[0_14px_40px_-20px_rgba(30,30,38,0.22)] backdrop-blur-xl"
              : "border-ink/[0.07] bg-white/65 shadow-[0_8px_28px_-18px_rgba(109,40,217,0.18)] backdrop-blur-lg"
          }`}
        >
          {/* Logo & Marque */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 transition-opacity hover:opacity-85"
          >
            <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full ring-1 ring-violet/20">
              <Image
                src={SITE.logoPath}
                alt={SITE.brand}
                width={32}
                height={32}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[13px] font-semibold tracking-tight text-ink">
                GABF<span className="text-violet">.</span>GRAPHIKA
              </span>
              <span className="font-mono text-[10px] tracking-[0.06em] text-muted hidden sm:block">
                Design × Web IA
              </span>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.slice(1, 5).map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                    active
                      ? "bg-mist text-violet-deep"
                      : "text-muted hover:bg-wash/70 hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions droites */}
          <div className="flex items-center gap-1.5">
            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white transition-all hover:bg-violet-deep sm:inline-flex"
            >
              Démarrer
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/10 bg-surface px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-violet/30 hover:text-violet-deep md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span>{menuOpen ? "Fermer" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu Overlay Mobile arrondi (inspiration adamperlis.com) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-ink/20 p-4 pt-20 backdrop-blur-sm md:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex max-w-md flex-col justify-between overflow-hidden rounded-3xl border border-ink/10 bg-surface p-6 shadow-[0_30px_80px_-24px_rgba(30,30,38,0.3)]"
            >
              <div>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                  Navigation
                </p>
                <ul className="space-y-1">
                  {NAV_LINKS.map((link) => {
                    const active =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={`group flex items-center justify-between rounded-2xl px-3 py-2.5 transition-colors ${
                            active
                              ? "bg-mist text-violet-deep"
                              : "text-ink hover:bg-wash/60"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-mono text-xs tabular-nums text-faint">
                              {link.num}
                            </span>
                            <span className="text-xl font-medium tracking-tight">
                              {link.label}
                            </span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-6 border-t border-ink/[0.08] pt-5">
                <p className="text-xs text-muted">{SITE.email}</p>
                <p className="mt-1 font-mono text-xs text-violet-deep">
                  {SITE.phoneDisplay}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
