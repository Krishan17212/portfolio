"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// All words sit in one grid cell so the width doesn't jump
const RotatingWord = ({
  words,
  interval = 2200,
}: {
  words: string[];
  interval?: number;
}) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {words.map((w) => (
        <span
          key={w}
          className="invisible col-start-1 row-start-1 font-extrabold"
          aria-hidden
        >
          {w}
        </span>
      ))}
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={words[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-grad col-start-1 row-start-1 text-left font-extrabold"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  );
};

export default RotatingWord;
