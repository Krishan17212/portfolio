"use client";

import { motion } from "motion/react";
import { inView, reveal, stagger } from "@/lib/motion";
import { SKILLS } from "@/data/portfolio";
import Section from "./Section";

const Stack = () => {
  return (
    <Section id="stack" eyebrow="Stack" title="Tools I reach for">
      <motion.div
        variants={stagger}
        {...inView}
        className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Object.entries(SKILLS).map(([group, list]) => (
          <motion.div key={group} variants={reveal} className="glass p-5">
            <h3 className="mb-3 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-muted">
              {group}
            </h3>
            <ul className="flex flex-wrap gap-1.5">
              {list.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

export default Stack;
