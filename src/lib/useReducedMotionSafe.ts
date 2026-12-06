"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/** Like useReducedMotion, but false until mounted so server and client markup match on hydration. */
export function useReducedMotionSafe(): boolean {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduce;
}
