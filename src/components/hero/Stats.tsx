"use client";

import { animate, motion, useInView } from "motion/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useEffect, useRef, useState } from "react";
import { reveal, stagger } from "@/lib/motion";
import { STATS } from "@/data/portfolio";

const CountUp = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotionSafe();
  const [n, setN] = useState(value);

  useEffect(() => {
    if (!seen || reduce) return;
    const controls = animate(0, value, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [seen, reduce, value]);

  return (
    <b
      ref={ref}
      className="text-grad block text-[24px] font-extrabold leading-[1.1] tracking-[-0.04em] tabular-nums sm:text-[34px]"
    >
      {n}
      {suffix}
    </b>
  );
};

const Stats = ({ repoCount }: { repoCount: number | null }) => {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="mt-2 grid w-full max-w-[760px] grid-cols-3 gap-2 sm:gap-3.5"
    >
      {STATS.map((s) => {
        // Live repo count, falls back to the number in the data file
        const value = s.live && repoCount ? repoCount : s.value;
        return (
          <motion.div
            key={s.label}
            variants={reveal}
            className="glass p-3 text-left sm:px-5 sm:py-[18px]"
          >
            <CountUp value={value} suffix={s.suffix} />
            <span className="mt-0.5 block text-xs leading-snug text-muted sm:text-[13px]">
              {s.label}
            </span>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default Stats;
