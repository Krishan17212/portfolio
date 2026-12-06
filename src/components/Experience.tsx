"use client";

import { motion } from "motion/react";
import { inView, reveal } from "@/lib/motion";
import { EXPERIENCE } from "@/data/portfolio";
import Section from "./Section";

const Experience = () => {
  const jobs = EXPERIENCE.filter((x) => x.confirmed);
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="relative mx-auto grid max-w-[820px] gap-[18px] pl-9">
        {/* Timeline line */}
        <span
          aria-hidden
          className="absolute bottom-2.5 left-[9px] top-2.5 w-0.5 rounded-full bg-btn shadow-[0_0_18px_#db2777]"
        />
        {jobs.map((x) => (
          <motion.li
            key={x.company}
            variants={reveal}
            {...inView}
            className="glass relative px-6 py-[22px]"
          >
            <span
              aria-hidden
              className="absolute -left-[33px] top-7 h-3.5 w-3.5 rounded-full border-[3px] border-accent bg-bg shadow-[0_0_12px_var(--accent)]"
            />
            <span className="text-[12.5px] font-semibold text-accent">
              {x.when}
            </span>
            <h3 className="mt-1 text-xl font-bold">{x.role}</h3>
            <div className="text-sm text-muted">{x.company}</div>
            <ul className="ml-[18px] mt-2.5 grid list-disc gap-1 text-[14.5px] text-muted">
              {x.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {x.stack.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
