"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { LuSearch } from "react-icons/lu";
import { cn } from "@/lib/cn";
import { onOpenPalette, openProject } from "@/lib/events";
import { LINKS, NAV, PROJECTS, RESUME, TYPE_LABEL } from "@/data/portfolio";

interface Command {
  group: string;
  label: string;
  hint?: string;
  run: () => void;
}

const go = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const openUrl = (url: string) =>
  window.open(url, "_blank", "noopener,noreferrer");

// Cmd + K menu
const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const { resolvedTheme, setTheme } = useTheme();

  const commands = useMemo<Command[]>(
    () => [
      ...NAV.map((n) => ({
        group: "Go to",
        label: n.label,
        run: () => go(n.id),
      })),
      ...PROJECTS.map((p) => ({
        group: "Projects",
        label: p.name,
        hint: TYPE_LABEL[p.type],
        run: () => openProject(p.id),
      })),
      {
        group: "Links",
        label: "Résumé",
        run: () =>
          RESUME.download ? window.open(RESUME.href) : openUrl(RESUME.href),
      },
      {
        group: "Links",
        label: "GitHub",
        hint: "Krishan17212",
        run: () => openUrl(LINKS.github),
      },
      { group: "Links", label: "LinkedIn", run: () => openUrl(LINKS.linkedin) },
      {
        group: "Settings",
        label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`,
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
    ],
    [resolvedTheme, setTheme],
  );

  const q = query.trim().toLowerCase();
  const results = q
    ? commands.filter((c) =>
        `${c.label} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(q),
      )
    : commands;

  const show = useCallback(() => {
    opener.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setSel(0);
    setOpen(true);
  }, []);
  const hide = useCallback(() => {
    setOpen(false);
    opener.current?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) opener.current = document.activeElement as HTMLElement | null;
          return !o;
        });
        setQuery("");
        setSel(0);
      }
    };
    document.addEventListener("keydown", onKey);
    const off = onOpenPalette(show);
    return () => {
      document.removeEventListener("keydown", onKey);
      off();
    };
  }, [show]);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 20);
  }, [open]);

  useEffect(() => {
    document.getElementById(`cmd-${sel}`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const run = (c: Command) => {
    setOpen(false);
    // Close the menu first
    setTimeout(c.run, 60);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => (results.length ? (s + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) =>
        results.length ? (s - 1 + results.length) % results.length : 0,
      );
    } else if (e.key === "Enter" && results[sel]) {
      e.preventDefault();
      run(results[sel]);
    } else if (e.key === "Escape") {
      hide();
    }
  };

  let lastGroup = "";
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            className="absolute inset-0 bg-[#02061799] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={hide}
          />
          {/* Flex for centering, motion uses transform */}
          <div className="pointer-events-none absolute inset-x-0 top-[14vh] flex justify-center px-3">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto w-full max-w-[600px] overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl"
            >
              <div className="flex items-center gap-2.5 border-b border-line px-4 py-3.5">
                <LuSearch
                  className="h-[18px] w-[18px] text-muted"
                  aria-hidden
                />
                <input
                  ref={input}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSel(0);
                  }}
                  onKeyDown={onKeyDown}
                  placeholder="Jump to a section, project or link…"
                  aria-label="Search commands"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="cmd-list"
                  aria-activedescendant={
                    results.length ? `cmd-${sel}` : undefined
                  }
                  autoComplete="off"
                  className="flex-1 bg-transparent text-base outline-none placeholder:text-muted"
                />
                <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">
                  esc
                </kbd>
              </div>
              <ul
                id="cmd-list"
                role="listbox"
                className="max-h-[360px] overflow-auto p-1.5"
              >
                {results.length === 0 && (
                  <li className="p-4 text-sm text-muted">
                    No results for “{query}”
                  </li>
                )}
                {results.map((c, i) => {
                  const header = c.group !== lastGroup;
                  lastGroup = c.group;
                  return (
                    <li key={`${c.group}-${c.label}`} role="presentation">
                      {header && (
                        <div className="px-2.5 pb-1 pt-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                          {c.group}
                        </div>
                      )}
                      <div
                        id={`cmd-${i}`}
                        role="option"
                        aria-selected={i === sel}
                        onMouseMove={() => i !== sel && setSel(i)}
                        onClick={() => run(c)}
                        className={cn(
                          "flex cursor-pointer items-center gap-2.5 rounded-[10px] p-2.5 text-[14.5px]",
                          i === sel && "bg-accent-soft text-accent",
                        )}
                      >
                        {c.label}
                        {c.hint && (
                          <small className="ml-auto text-xs text-muted">
                            {c.hint}
                          </small>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
