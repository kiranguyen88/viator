"use client";

import { useState, useRef, useEffect } from "react";

interface CoffeeButtonProps {
  isFocused: boolean;
}

export default function CoffeeButton({ isFocused }: CoffeeButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const copyAccount = () => {
    navigator.clipboard.writeText("0071001241491").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      ref={ref}
      className={`fixed bottom-5 left-6 z-40 transition-opacity duration-700 ease-in-out
        ${isFocused ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      {open && (
        <div className="mb-3 w-64 rounded-xl border border-stone-200 dark:border-slate-700
          bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xl p-4
          animate-scaleIn origin-bottom-left">
          <p className="text-[11px] font-sans font-semibold text-stone-400 dark:text-slate-500 uppercase tracking-widest mb-3">
            Buy me a coffee ☕
          </p>
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-xs text-stone-500 dark:text-slate-400 font-sans">Name</span>
              <span className="text-xs font-semibold text-stone-800 dark:text-slate-200 font-sans">NGUYEN XUAN HA</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-stone-500 dark:text-slate-400 font-sans">Bank</span>
              <span className="text-xs font-semibold text-stone-800 dark:text-slate-200 font-sans">VIETCOMBANK</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-stone-500 dark:text-slate-400 font-sans">Account</span>
              <button
                onClick={copyAccount}
                className="text-xs font-semibold font-mono text-stone-800 dark:text-slate-200
                  hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-150"
                title="Click to copy"
              >
                {copied ? "Copied ✓" : "0071001241491"}
              </button>
            </div>
          </div>
          <p className="mt-3 text-[10px] text-stone-400 dark:text-slate-600 font-sans text-center">
            Click the account number to copy
          </p>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Buy me a coffee"
        className="flex items-center gap-1.5 rounded-full
          px-3 py-1.5 text-xs font-sans font-medium
          border border-stone-300 dark:border-slate-600
          text-stone-500 dark:text-slate-400
          bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm
          hover:border-stone-500 dark:hover:border-slate-400
          hover:text-stone-700 dark:hover:text-slate-200
          transition-all duration-200 shadow-sm"
      >
        ☕ <span>Buy me a coffee</span>
      </button>
    </div>
  );
}
