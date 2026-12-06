"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { inView, reveal } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  className?: string;
  children: ReactNode;
}

const Section = ({
  id,
  eyebrow,
  title,
  subtitle,
  className,
  children,
}: SectionProps) => {
  return (
    <section
      id={id}
      className={cn("pt-[120px]", className)}
      aria-labelledby={`${id}-title`}
    >
      <motion.div
        variants={reveal}
        {...inView}
        className="mb-9 grid justify-items-center gap-2.5 text-center"
      >
        <span className="eyebrow">{eyebrow}</span>
        <h2
          id={`${id}-title`}
          className="text-[clamp(32px,4.6vw,56px)] font-extrabold leading-[1.05] tracking-[-0.045em]"
        >
          {title}
        </h2>
        {subtitle && <p className="max-w-[560px] text-muted">{subtitle}</p>}
      </motion.div>
      {children}
    </section>
  );
};

export default Section;
