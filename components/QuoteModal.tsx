"use client";

import { useEffect } from "react";
import type { Quote } from "@/lib/quotes";
import type { Lang } from "@/lib/i18n";

interface QuoteModalProps {
  quote: Quote | null;
  lang: Lang;
  onClose: () => void;
}

export default function QuoteModal({ quote, lang, onClose }: QuoteModalProps) {
  useEffect(() => {
    if (!quote) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [quote, onClose]);

  if (!quote) return null;

  // viQuotes are already in Vietnamese (no textVi field); enQuotes have textVi translations
  const displayText = lang === "vi" ? (quote.textVi ?? quote.text) : quote.text;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative max-w-xl w-full rounded-2xl p-10 shadow-2xl
          bg-parchment dark:bg-slate-900
          border border-stone-200 dark:border-slate-700
          animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative open-quote glyph */}
        <span
          aria-hidden
          className="absolute top-4 left-8 text-7xl leading-none select-none
            text-stone-200 dark:text-slate-700 font-serif"
        >
          &ldquo;
        </span>

        <blockquote className="relative mt-4">
          <p className="font-serif text-xl leading-relaxed text-stone-900 dark:text-slate-100 italic">
            {displayText}
          </p>
          <footer className="mt-6 text-sm font-sans text-stone-500 dark:text-slate-400 not-italic">
            <span className="font-medium text-stone-700 dark:text-slate-300">
              — {quote.author}
            </span>
            {quote.source && (
              <span className="ml-1 italic">, {quote.source}</span>
            )}
          </footer>
        </blockquote>

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center
            rounded-full text-stone-400 hover:text-stone-700 dark:text-slate-500 dark:hover:text-slate-200
            transition-colors duration-200"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
