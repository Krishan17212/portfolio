"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import type { PointerEvent } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { TYPE_LABEL, type Project } from "@/data/portfolio";
import ProjectMedia from "./ProjectMedia";

// Tilt card
const ProjectCard = ({
  project: p,
  onOpen,
}: {
  project: Project;
  onOpen: (id: string) => void;
}) => {
  const reduce = useReducedMotionSafe();
  const rx = useSpring(0, { stiffness: 250, damping: 22 });
  const ry = useSpring(0, { stiffness: 250, damping: 22 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgba(255,255,255,.16), transparent 45%)`;

  const move = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    rx.set((0.5 - y) * 8);
    ry.set((x - 0.5) * 10);
    gx.set(x * 100);
    gy.set(y * 100);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={move}
      onPointerLeave={leave}
      className="group glass relative flex cursor-pointer flex-col p-2.5"
    >
      <button
        type="button"
        onClick={() => onOpen(p.id)}
        aria-label={`Open ${p.name} details`}
        className="absolute inset-0 z-10 rounded-glass"
      />
      <div className="relative aspect-[16/10] overflow-hidden rounded-[15px]">
        <ProjectMedia
          project={p}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
          className="transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 px-2.5 pb-2 pt-4">
        <span className="text-[12.5px] font-semibold text-accent">
          {TYPE_LABEL[p.type]}
          {p.caseStudy ? " · Case study" : ""}
          {p.status ? ` · ${p.status}` : ""} · {p.year}
        </span>
        <h3 className="flex items-center gap-2 text-[19px] font-bold tracking-[-0.02em]">
          {p.name}
          <LuArrowUpRight
            className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </h3>
        <p className="line-clamp-3 text-[14px] text-muted">{p.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {p.stack.slice(0, 4).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>
      {!reduce && (
        <motion.span
          aria-hidden
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 rounded-glass opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
    </motion.article>
  );
};

export default ProjectCard;
