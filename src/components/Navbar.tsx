"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LuCommand, LuDownload, LuMenu, LuX } from "react-icons/lu";
import { openPalette } from "@/lib/events";
import { cn } from "@/lib/cn";
import { NAV, RESUME } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  // Active link on scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Close menu on escape or outside click
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMenuOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen]);

  return (
    <header
      ref={header}
      className="glass sticky top-3 z-40 mx-auto mt-3 flex w-[calc(100%-24px)] max-w-site items-center gap-4 !rounded-full py-2 pl-4 pr-2"
    >
      <a
        href="#top"
        className="flex items-center gap-2.5 font-bold"
        aria-label="Krishan Kumar, back to top"
      >
        <span className="grid h-[30px] w-[30px] place-items-center rounded-[10px] bg-btn text-sm text-white">
          K
        </span>
        Krishan
      </a>
      <nav aria-label="Sections" className="mx-auto hidden gap-0.5 lg:flex">
        {NAV.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
            className={cn(
              "rounded-full px-[13px] py-2 text-sm transition-colors",
              active === id
                ? "bg-surface-2 text-fg"
                : "text-muted hover:bg-surface-2 hover:text-fg",
            )}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
        <button
          type="button"
          onClick={openPalette}
          aria-label="Open command palette"
          title="Command palette (⌘K)"
          className="hidden h-10 items-center gap-1 rounded-full px-2.5 text-muted transition-colors hover:bg-surface-2 hover:text-fg sm:flex"
        >
          <LuCommand className="h-4 w-4" aria-hidden />
          <kbd className="font-mono text-xs">K</kbd>
        </button>
        <ThemeToggle />
        <a
          className="btn-primary !py-2.5"
          href={RESUME.href}
          {...(RESUME.download
            ? { download: true }
            : { target: "_blank", rel: "noopener noreferrer" })}
        >
          <LuDownload className="h-4 w-4" aria-hidden />
          {RESUME.label}
        </a>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg lg:hidden"
        >
          {menuOpen ? (
            <LuX className="h-[18px] w-[18px]" aria-hidden />
          ) : (
            <LuMenu className="h-[18px] w-[18px]" aria-hidden />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Sections"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass absolute inset-x-0 top-full mt-2 flex flex-col gap-0.5 bg-bg p-2 lg:hidden"
          >
            {NAV.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "rounded-2xl px-4 py-3 text-[15px] transition-colors",
                  active === id
                    ? "bg-surface-2 text-fg"
                    : "text-muted hover:bg-surface-2 hover:text-fg",
                )}
              >
                {label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
