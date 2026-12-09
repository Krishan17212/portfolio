"use client";

import { motion } from "motion/react";
import { LuArrowRight, LuMail } from "react-icons/lu";
import { reveal, stagger } from "@/lib/motion";
import { PROFILE } from "@/data/portfolio";
import HeroShot from "./HeroShot";
import RotatingWord from "./RotatingWord";
import Stats from "./Stats";

const Hero = ({ repoCount }: { repoCount: number | null }) => {
  return (
    <section
      aria-label="Introduction"
      className="flex flex-col items-center pb-5 pt-14 text-center sm:pt-[84px]"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center gap-[22px]"
      >
        {PROFILE.available && (
          <motion.span
            variants={reveal}
            className="glass inline-flex items-center gap-2 !rounded-full px-3.5 py-1.5 text-[13px] font-medium"
          >
            <span className="status-dot" />
            Open to new roles
          </motion.span>
        )}
        <motion.h1
          variants={reveal}
          className="text-grad bg-[length:200%_auto] pb-[0.06em] text-[clamp(50px,10vw,136px)] font-extrabold leading-[.95] tracking-[-0.055em] [animation:sheen_10s_linear_infinite]"
        >
          {PROFILE.name}
        </motion.h1>
        <motion.p
          variants={reveal}
          className="text-[clamp(19px,2.5vw,28px)] font-semibold text-muted"
        >
          {PROFILE.role.replace("Developer", "developer")} building with{" "}
          <RotatingWord words={PROFILE.rotating} />
        </motion.p>
        <motion.p
          variants={reveal}
          className="max-w-[620px] text-[17px] text-muted"
        >
          {PROFILE.short}
        </motion.p>
        <motion.div
          variants={reveal}
          className="flex flex-wrap justify-center gap-2.5"
        >
          <a href="#work" className="btn-primary">
            See my work <LuArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a href="#contact" className="btn-ghost">
            <LuMail className="h-4 w-4" aria-hidden /> Get in touch
          </a>
        </motion.div>
      </motion.div>
      <div className="mt-[22px] flex w-full flex-col items-center">
        <Stats repoCount={repoCount} />
        <HeroShot />
      </div>
    </section>
  );
};

export default Hero;
