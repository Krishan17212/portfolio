"use client";

import { useEffect, useState } from "react";
import { LuArrowUp } from "react-icons/lu";
import { cn } from "@/lib/cn";

const BackToTop = () => {
  const [show, setShow] = useState(false);

  // Show after the first screen
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={cn(
        "glass fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center !rounded-full text-muted transition-all duration-300 hover:text-accent",
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <LuArrowUp className="h-[18px] w-[18px]" aria-hidden />
    </a>
  );
};

export default BackToTop;
