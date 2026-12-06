"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import Image from "next/image";
import { useRef } from "react";
import { openProject } from "@/lib/events";
import { PROJECTS } from "@/data/portfolio";

/** The flagship project, tilted back in 3D; it flattens as it scrolls into view. */
export default function HeroShot() {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotionSafe();
  const p = PROJECTS.find((x) => x.featured) ?? PROJECTS[0];
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.35, 1]);

  return (
    <div className="mt-8 w-full max-w-[1040px] [perspective:1400px]">
      <motion.button
        ref={ref}
        type="button"
        onClick={() => openProject(p.id)}
        aria-label={`Open ${p.name} details`}
        style={reduce ? undefined : { rotateX, scale, opacity }}
        className="glass relative block w-full !rounded-[28px] p-2.5"
      >
        {p.image && (
          <Image
            src={p.image}
            alt={`${p.name} screenshot`}
            width={1600}
            height={900}
            priority
            sizes="(max-width: 1100px) 100vw, 1040px"
            className="rounded-[20px] dark:hidden"
          />
        )}
        {p.imageDark && (
          <Image
            src={p.imageDark}
            alt={`${p.name} screenshot`}
            width={1600}
            height={900}
            sizes="(max-width: 1100px) 100vw, 1040px"
            className="hidden rounded-[20px] dark:block"
          />
        )}
      </motion.button>
    </div>
  );
}
