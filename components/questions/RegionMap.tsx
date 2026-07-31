"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { REGIONS } from "@/lib/regions";

const Inner = dynamic(() => import("./RegionMapInner"), { ssr: false });

interface Props {
  value?: string;
  onChange: (id: string) => void;
}

export default function RegionMap({ value, onChange }: Props) {
  const name = value ? REGIONS.find((r) => r.id === value)?.name : undefined;

  return (
    <div className="space-y-3">
      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-[var(--color-slate-accent)]/15 shadow-[0_30px_80px_-30px_rgba(48,51,66,0.35)]">
        <Inner value={value} onChange={onChange} />

        {/* Confirmation « Bien reçu » au clic — la carte s'auto-avance ensuite */}
        <AnimatePresence>
          {value && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 bottom-4 z-[1000] flex justify-center px-4 pointer-events-none"
            >
              <div className="flex items-center gap-2.5 rounded-full bg-white/95 backdrop-blur px-4 py-2.5 shadow-[0_16px_40px_-12px_rgba(48,51,66,0.5)] border border-[var(--color-slate-accent)]/10">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500 shrink-0">
                  <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M2.5 6.2L5 8.7L9.5 3.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-sm font-medium text-[var(--color-brand-100)]">
                  Bien reçu{name ? ` — ${name}` : ""}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-xs text-slate-500 text-center">
        {value
          ? "Bien reçu ✓ On lance ton analyse…"
          : "Touche la carte près de ta propriété — on sélectionne le secteur le plus proche."}
      </p>
    </div>
  );
}
