"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

// false on first render so server and client html match
export const useReducedMotionSafe = (): boolean => {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduce;
};
