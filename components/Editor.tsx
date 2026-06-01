"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useAutoSave, loadContent } from "@/lib/useAutoSave";
import { getRandomQuote } from "@/lib/quotes";
import { t, type Lang } from "@/lib/i18n";
import type { Quote } from "@/lib/quotes";
import QuoteModal from "@/components/QuoteModal";
import PrefsPanel from "@/components/PrefsPanel";
import CoffeeButton from "@/components/CoffeeButton";

const FOCUS_DELAY_MS = 1500;
type FontSize = "text-base" | "text-lg" | "text-xl";

function computeMetrics(text: string) {
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return { words, minutes };
}

function downloadFile(content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `viator-${new Date().toISOString().slice(0, 10)}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Editor() {
  const [content, setContent]           = useState("");
  const [isFocused, setIsFocused]       = useState(false);
  const [quote, setQuote]               = useState<Quote | null>(null);
  const [saved, setSaved]               = useState(false);
  const [lang, setLang]                 = useState<Lang>("en");
  const [fontSize, setFontSize]         = useState<FontSize>("text-lg");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [prefsOpen, setPrefsOpen]       = useState(false);

  const focusTimerRef  = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevContentRef = useRef("");

  useAutoSave(content);

  useEffect(() => {
    setContent(loadContent());
    const l = localStorage.getItem("viator_lang") as Lang | null;
    if (l) setLang(l);
    const s = localStorage.getItem("viator_fontsize") as FontSize | null;
    if (s) setFontSize(s);
  }, []);

  useEffect(() => { localStorage.setItem("viator_lang", lang); }, [lang]);
  useEffect(() => { localStorage.setItem("viator_fontsize", fontSize); }, [fontSize]);

  // "Saved" flash
  useEffect(() => {
    if (content === prevContentRef.current) return;
    prevContentRef.current = content;
    const t1 = setTimeout(() => setSaved(true), 2200);
    const t2 = setTimeout(() => setSaved(false), 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [content]);

  // Focus mode — show chrome on mouse move, auto-hide after idle
  useEffect(() => {
    const onMove = () => {
      if (focusTimerRef.current) clearTimeout(focusTimerRef.current);
      setIsFocused(false);
      focusTimerRef.current = setTimeout(() => setIsFocused(true), FOCUS_DELAY_MS);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Keyboard shortcut Cmd/Ctrl+J
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "j") {
        e.preventDefault();
        setQuote(getRandomQuote(lang));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lang]);

  // Fullscreen sync
  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setSaved(false);
    // Hide chrome immediately when typing starts
    if (focusTimerRef.current) clearTimeout(focusTimerRef.current);
    setIsFocused(true);
  }, []);

  const tr = t[lang];
  const { words, minutes } = computeMetrics(content);
  const chromeClass = isFocused ? "opacity-0 pointer-events-none" : "opacity-100";

  return (
    <div className="relative min-h-screen flex flex-col bg-parchment dark:bg-[#1c2333]">

      {/* ── Header ── */}
      <header
        className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between
          px-8 py-5 transition-opacity duration-700 ease-in-out ${chromeClass}`}
      >
        <span className="font-serif text-lg tracking-wide text-stone-700 dark:text-slate-400 select-none">
          {tr.brand}
        </span>

        <div className="relative flex items-center gap-3">
          {/* Inspire */}
          <button
            onClick={() => setQuote(getRandomQuote(lang))}
            className="text-xs font-sans px-3 py-1.5 rounded-full
              border border-stone-400 dark:border-slate-600
              text-stone-700 dark:text-slate-400
              hover:border-stone-700 dark:hover:border-slate-400
              hover:text-stone-900 dark:hover:text-slate-200
              transition-all duration-200"
          >
            {tr.inspire}
            <kbd className="ml-2 text-[10px] opacity-50">⌘J</kbd>
          </button>

          {/* Download */}
          <button
            onClick={() => downloadFile(content)}
            aria-label="Download"
            disabled={content.trim() === ""}
            className="w-8 h-8 flex items-center justify-center rounded-full
              text-stone-500 dark:text-slate-400
              hover:text-stone-800 dark:hover:text-slate-200
              disabled:opacity-30 disabled:cursor-not-allowed
              transition-colors duration-200"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </button>

          {/* Preferences */}
          <button
            onClick={() => setPrefsOpen((o) => !o)}
            aria-label="Preferences"
            className={`w-8 h-8 flex items-center justify-center rounded-full
              transition-colors duration-200
              ${prefsOpen
                ? "bg-stone-200 dark:bg-slate-700 text-stone-800 dark:text-slate-200"
                : "text-stone-500 dark:text-slate-400 hover:text-stone-800 dark:hover:text-slate-200"
              }`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </button>

          {prefsOpen && (
            <PrefsPanel
              lang={lang}
              fontSize={fontSize}
              isFullscreen={isFullscreen}
              onLangToggle={() => setLang((l) => l === "en" ? "vi" : "en")}
              onFontSize={setFontSize}
              onFullscreen={toggleFullscreen}
              onClose={() => setPrefsOpen(false)}
            />
          )}
        </div>
      </header>

      {/* ── Editor ── */}
      <main className="flex-1 flex justify-center pt-28 pb-24 px-6">
        <textarea
          autoFocus
          value={content}
          onChange={handleChange}
          placeholder={tr.placeholder}
          spellCheck={lang === "en"}
          className={`w-full max-w-2xl resize-none bg-transparent outline-none
            font-serif ${fontSize} leading-8
            text-stone-900 dark:text-slate-200
            placeholder:text-stone-400 dark:placeholder:text-slate-600
            caret-stone-500 dark:caret-slate-400
            min-h-[calc(100vh-12rem)]`}
        />
      </main>

      {/* ── Footer ── */}
      <footer
        className={`fixed bottom-0 inset-x-0 z-40 flex items-center justify-between
          px-8 py-4 transition-opacity duration-700 ease-in-out ${chromeClass}`}
      >
        <span
          className={`text-xs font-sans transition-opacity duration-500
            ${saved ? "opacity-100 text-emerald-600 dark:text-emerald-400" : "opacity-0"}`}
        >
          {tr.saved}
        </span>
        <span className="text-xs font-sans text-stone-500 dark:text-slate-500 tabular-nums">
          {tr.words(words)}
          <span className="mx-2 opacity-40">·</span>
          {tr.readTime(minutes)}
        </span>
      </footer>

      {/* ── Buy me a coffee (hides during focus mode) ── */}
      <CoffeeButton isFocused={isFocused} />

      {/* ── Quote modal ── */}
      <QuoteModal quote={quote} lang={lang} onClose={() => setQuote(null)} />
    </div>
  );
}
