"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/data";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        "Bonjour Fabius, je souhaite discuter d'un projet avec GABF GRAPHIKA."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/60 bg-ink px-3.5 py-3 text-sm font-medium text-white shadow-[0_14px_34px_-12px_rgba(109,40,217,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-deep sm:px-4"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-violet to-lavender text-white">
        <MessageCircle className="h-3.5 w-3.5" />
      </span>
      <span className="hidden sm:inline">Discuter sur WhatsApp</span>
    </a>
  );
}
