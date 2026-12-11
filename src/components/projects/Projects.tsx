"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { onOpenProject } from "@/lib/events";
import { inView, reveal } from "@/lib/motion";
import { LINKS, MORE_REPOS, PROJECTS } from "@/data/portfolio";
import Section from "../Section";
import FilterBar, { type Filter } from "./FilterBar";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

const LANG_COLOR: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
};

const Projects = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const shown = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          filter === "all" || p.type === filter || p.alsoIn?.includes(filter),
      ),
    [filter],
  );
  const close = useCallback(() => setOpenId(null), []);

  useEffect(() => onOpenProject(setOpenId), []);

  // Deep link: /#work/weatherlens opens that project
  useEffect(() => {
    const openFromHash = () => {
      const [section, id] = window.location.hash.slice(1).split("/");
      if (section !== "work" || !id) return;
      if (!PROJECTS.some((p) => p.id === id)) return;
      document.getElementById("work")?.scrollIntoView();
      setOpenId(id);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <Section
      id="work"
      eyebrow="Work"
      title="Selected projects"
      subtitle="Client sites in production and things I've built."
    >
      <motion.div
        variants={reveal}
        {...inView}
        className="mb-7 flex justify-center"
      >
        <FilterBar value={filter} onChange={setFilter} />
      </motion.div>

      <motion.div
        layout
        className="projects_grid grid gap-[18px] md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setOpenId} />
          ))}
        </AnimatePresence>
      </motion.div>

      <motion.div
        variants={reveal}
        {...inView}
        className="glass mt-[18px] p-5 sm:p-6"
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="font-bold">More on GitHub</h3>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent"
          >
            All repos <LuArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
        <ul className="grid gap-1 sm:grid-cols-3 sm:gap-4">
          {MORE_REPOS.map((r) => (
            <li key={r.repo}>
              <a
                href={`${LINKS.github}/${r.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl p-2 transition-colors hover:bg-surface-2"
              >
                <b className="font-mono text-[13.5px] font-medium">{r.repo}</b>
                <span className="block text-[13px] text-muted">{r.desc}</span>
                <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
                  <i
                    className="h-2 w-2 rounded-full"
                    style={{ background: LANG_COLOR[r.lang] }}
                  />
                  {r.lang}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>

      <ProjectModal
        project={PROJECTS.find((p) => p.id === openId) ?? null}
        onClose={close}
      />
    </Section>
  );
};

export default Projects;
