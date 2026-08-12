"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { REGIONS } from "@/lib/regions";

interface Props {
  value?: string;
  onChange: (id: string) => void;
}

// Normalise pour une recherche insensible aux accents et à la casse.
const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function RegionSearch({ value, onChange }: Props) {
  const [query, setQuery] = useState("");
  const selected = value ? REGIONS.find((r) => r.id === value) : undefined;

  const matches = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return REGIONS;
    return REGIONS.filter((r) => norm(r.name).includes(q));
  }, [query]);

  // Une fois le secteur choisi : confirmation « Bien reçu » (le formulaire
  // enchaîne automatiquement vers l'analyse ~1,1 s plus tard).
  if (selected) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <span className="flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 shadow-[0_16px_40px_-12px_rgba(16,185,129,0.55)] mb-5">
          <svg className="w-7 h-7 text-white" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M4 10.5L8.5 15L16 5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="font-serif text-2xl sm:text-3xl text-[var(--color-brand-100)]">
          Bien reçu !
        </p>
        <p className="mt-2 text-sm sm:text-base text-slate-500">
          Secteur : <span className="font-medium text-[var(--color-brand-200)]">{selected.name}</span>
        </p>
        <p className="mt-1 text-xs text-slate-400">On lance ton analyse…</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Champ de recherche */}
      <div className="relative">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
          viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"
        >
          <circle cx="9" cy="9" r="6" />
          <path d="M14 14L17 17" strokeLinecap="round" />
        </svg>
        <input
          autoFocus
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Écris ton secteur (ex. Sherbrooke, Magog…)"
          className="
            w-full glass-card rounded-xl pl-11 pr-4 py-3.5
            text-[var(--color-brand-100)] placeholder:text-slate-400/70
            text-base
            focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-400)]/35
          "
        />
      </div>

      {/* Liste des secteurs correspondants */}
      <div className="max-h-[300px] overflow-y-auto space-y-2 pr-1">
        {matches.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-8 px-4">
            Aucun secteur trouvé. On couvre Sherbrooke et les environs (~25 km) —
            essaie un autre nom.
          </p>
        ) : (
          matches.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => onChange(r.id)}
              className="
                w-full text-left glass-card rounded-xl px-4 py-3
                flex items-center justify-between gap-3
                hover:bg-white/70 hover:border-[var(--color-slate-accent)]/20
                transition-colors group
              "
            >
              <span className="font-medium text-[var(--color-brand-100)]">{r.name}</span>
              <svg className="w-4 h-4 text-slate-400 group-hover:text-[var(--color-brand-300)] transition-colors shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 10h10M11 6l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
