"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { PROJECT_FILTERS, type ProjectType } from "@/data/portfolio";

export type Filter = "all" | ProjectType;

type Props = {
  value: Filter;
  onChange: (filter: Filter) => void;
};

const FilterBar = ({ value, onChange }: Props) => {
  return (
    <div
      role="group"
      aria-label="Filter projects"
      className="filters flex flex-wrap justify-center gap-1.5"
    >
      {PROJECT_FILTERS.map((item) => {
        const active = value === item.key;
        return (
          <button
            key={item.key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.key)}
            className={cn(
              "relative rounded-full border px-3 py-1.5 text-[13px] font-medium backdrop-blur-[10px] transition-colors",
              active
                ? "border-transparent text-white"
                : "border-line bg-surface text-muted hover:text-fg",
            )}
          >
            {active && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-btn"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default FilterBar;
