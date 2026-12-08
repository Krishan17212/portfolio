"use client";

import { motion, useScroll, useSpring } from "motion/react";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, background: "var(--grad)" }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left"
    />
  );
};

export default ScrollProgress;
