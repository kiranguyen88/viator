"use client";

import { useRef, useEffect } from "react";
import { useTheme } from "next-themes";
import type { Lang } from "@/lib/i18n";

type FontSize = "text-base" | "text-lg" | "text-xl";

interface PrefsPanelProps {
  lang: Lang;
  fontSize: FontSize;
  isFullscreen: boolean;
  onLangToggle: () => void;
  onFontSize: (s: FontSize) => void;
  onFullscreen: () => void;
  onClose: () => void;
}

const SIZES: { value: FontSize; label: string }[] = [
  { value: "text-base", label: "A" },
  { value: "text-lg",   label: "Aa" },
  { value: "text-xl",   label: "AA" },
];

export default function PrefsPanel({
  lang, fontSize, isFullscreen,
  onLangToggle, onFontSize, onFullscreen, onClose,
}: PrefsPanelProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  const row = "flex items-center justify-between gap-6 py-2";
  const label = "text-xs font-sans text-stone-500 dark:text-slate-400 select-none";

  return (
    <div
      ref={ref}
      className="absolute top-14 right-8 z-50 w-56
        rounded-xl border border-stone-200 dark:border-slate-700
        bg-white/90 dark:bg-slate-900/90 backdrop-blur-md
        shadow-xl p-4 flex flex-col gap-1
        animate-scaleIn origin-top-right"
    >
      {/* Language */}
      <div className={row}>
        <span className={label}>Language</span>
        <button
          onClick={onLangToggle}
          className="flex items-center gap-1 text-xs font-semibold font-sans
            rounded-full px-3 py-1
            bg-stone-100 dark:bg-slate-800
            text-stone-700 dark:text-slate-300
            hover:bg-stone-200 dark:hover:bg-slate-700
            transition-colors duration-150"
        >
          <span className={lang === "en" ? "opacity-100" : "opacity-40"}>EN</span>
          <span className="opacity-30 mx-0.5">·</span>
          <span className={lang === "vi" ? "opacity-100" : "opacity-40"}>VI</span>
        </button>
      </div>

      {/* Font size */}
      <div className={row}>
        <span className={label}>Font size</span>
        <div className="flex items-center gap-1">
          {SIZES.map((s) => (
            <button
              key={s.value}
              onClick={() => onFontSize(s.value)}
              className={`w-8 h-7 flex items-center justify-center rounded-md text-xs font-bold font-sans
                transition-colors duration-150
                ${fontSize === s.value
                  ? "bg-stone-800 dark:bg-slate-200 text-white dark:text-slate-900"
                  : "text-stone-500 dark:text-slate-400 hover:bg-stone-100 dark:hover:bg-slate-800"
                }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div className={row}>
        <span className={label}>Theme</span>
        <button
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="flex items-center gap-1 text-xs font-semibold font-sans
            rounded-full px-3 py-1
            bg-stone-100 dark:bg-slate-800
            text-stone-700 dark:text-slate-300
            hover:bg-stone-200 dark:hover:bg-slate-700
            transition-colors duration-150"
        >
          <span className={resolvedTheme !== "dark" ? "opacity-100" : "opacity-40"}>Light</span>
          <span className="opacity-30 mx-0.5">·</span>
          <span className={resolvedTheme === "dark" ? "opacity-100" : "opacity-40"}>Dark</span>
        </button>
      </div>

      {/* Fullscreen */}
      <div className={row}>
        <span className={label}>Fullscreen</span>
        <button
          onClick={onFullscreen}
          className="flex items-center justify-center w-8 h-7 rounded-md
            text-stone-500 dark:text-slate-400
            hover:bg-stone-100 dark:hover:bg-slate-800
            transition-colors duration-150"
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        >
          {isFullscreen ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/>
              <path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8V5a2 2 0 0 1 2-2h3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/>
              <path d="M21 16v3a2 2 0 0 1-2 2h-3"/><path d="M8 21H5a2 2 0 0 1-2-2v-3"/>
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
