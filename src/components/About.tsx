"use client";

import { motion } from "motion/react";
import { inView, reveal, stagger } from "@/lib/motion";
import { ABOUT, OFF_THE_CLOCK } from "@/data/portfolio";
import Rich from "./Rich";
import Section from "./Section";

const About = () => {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          Designs in, <span className="text-grad">websites out.</span>
        </>
      }
    >
      <motion.div
        variants={stagger}
        {...inView}
        className="grid gap-4 md:grid-cols-[1.6fr_1fr]"
      >
        <motion.div variants={reveal} className="glass p-[22px] sm:p-7">
          {ABOUT.map((t, i) => (
            <p key={i} className="mb-3.5 text-base text-muted last:mb-0">
              <Rich text={t} />
            </p>
          ))}
        </motion.div>
        <motion.div
          variants={reveal}
          className="glass grid content-start gap-3.5 p-[22px] sm:p-7"
        >
          <h3 className="mb-1 text-xl font-bold">Off the clock</h3>
          {OFF_THE_CLOCK.map((o) => (
            <div
              key={o.label}
              className="flex items-center gap-3.5 font-semibold"
            >
              <span
                className="grid h-12 w-12 place-items-center rounded-[14px] border border-line bg-surface-2 text-[22px]"
                aria-hidden
              >
                {o.emoji}
              </span>
              {o.label}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default About;
