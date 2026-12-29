import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const viewport: Viewport = {
  themeColor: "#f4f3f7",
};

export const metadata: Metadata = {
  title: {
    default: "GABF GRAPHIKA — Design graphique & création web IA",
    template: "%s | GABF GRAPHIKA",
  },
  description:
    "Fabius Gnedji — GABF GRAPHIKA conçoit des flyers, affiches, supports print, packs graphiques et sites web assistés par l'IA depuis Abomey-Calavi, Bénin.",
  keywords: [
    "GABF GRAPHIKA",
    "Fabius Gnedji",
    "design graphique",
    "création web IA",
    "graphiste Bénin",
    "Abomey-Calavi",
    "Cotonou",
    "flyers",
    "affiches",
    "site vitrine",
  ],
  icons: {
    icon: [{ url: "/logo/logo_gabf.svg", type: "image/svg+xml" }],
    shortcut: "/logo/logo_gabf.svg",
    apple: "/logo/logo_gabf.svg",
  },
  openGraph: {
    title: "GABF GRAPHIKA — Design graphique & création web IA",
    description:
      "Des visuels qui marquent et des sites web qui convertissent — flyers, affiches, supports print et landing pages sur mesure.",
    locale: "fr_BJ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased selection:bg-lilac selection:text-ink">
        <MotionProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
