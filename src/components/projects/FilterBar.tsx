"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { PROJECT_FILTERS, type ProjectType } from "@/data/portfolio";

export type Filter = "all" | ProjectType;

export default function FilterBar({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  return (
    <div role="group" aria-label="Filter projects" className="glass inline-flex flex-wrap justify-center gap-1 !rounded-full p-1">
      {PROJECT_FILTERS.map((f) => (
        <button
          key={f.key}
          type="button"
          aria-pressed={value === f.key}
          onClick={() => onChange(f.key)}
          className={cn(
            "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
            value === f.key ? "text-white" : "text-muted hover:text-fg",
          )}
        >
          {value === f.key && (
            <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-btn" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
          )}
          <span className="relative">{f.label}</span>
        </button>
      ))}
    </div>
  );
}
