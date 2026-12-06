"use client";

import { useEffect, useState } from "react";
import { LuCommand, LuDownload } from "react-icons/lu";
import { openPalette } from "@/lib/events";
import { cn } from "@/lib/cn";
import { NAV, RESUME } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [active, setActive] = useState<string | null>(null);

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

  return (
    <header className="glass sticky top-3 z-40 mx-auto mt-3 flex w-[calc(100%-24px)] max-w-site items-center gap-4 !rounded-full py-2 pl-4 pr-2">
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
      </div>
    </header>
  );
};

export default Navbar;
