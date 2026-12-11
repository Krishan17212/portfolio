"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import {
  LuArrowUpRight,
  LuGithub,
  LuLock,
  LuMessageCircle,
  LuX,
} from "react-icons/lu";
import { TYPE_LABEL, type Project } from "@/data/portfolio";
import ProjectMedia from "./ProjectMedia";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ProjectModal = ({
  project: p,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) => {
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!p) return;
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Focus close button
    const t = setTimeout(
      () => dialog.current?.querySelector<HTMLElement>("[data-close]")?.focus(),
      30,
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !dialog.current) return;
      const els = [...dialog.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, [p, onClose]);

  return (
    <AnimatePresence>
      {p && (
        <div className="fixed inset-0 z-[70] grid place-items-center p-3">
          <motion.div
            className="absolute inset-0 bg-[#02061799] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="relative max-h-[calc(100vh-40px)] w-full max-w-[1080px] overflow-auto rounded-[28px] border border-line bg-bg shadow-2xl"
          >
            <button
              data-close
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 grid h-[38px] w-[38px] place-items-center rounded-full bg-black/55 text-white"
            >
              <LuX className="h-[18px] w-[18px]" />
            </button>
            <div className="relative aspect-[16/7] overflow-hidden border-b border-line">
              <ProjectMedia project={p} sizes="1080px" />
            </div>
            <div className="grid gap-7 p-5 sm:p-8 md:grid-cols-[3fr_2fr] md:gap-10">
              <div>
                <h2
                  id="project-title"
                  className="text-[32px] font-bold leading-tight tracking-[-0.03em]"
                >
                  {p.name}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {TYPE_LABEL[p.type]} · {p.year}
                  {p.status ? ` · ${p.status}` : ""}
                </p>
                {p.tagline && (
                  <p className="mt-3 text-[19px] font-semibold leading-snug tracking-[-0.01em] text-accent">
                    {p.tagline}
                  </p>
                )}

                {/* Quick facts */}
                {p.facts && (
                  <dl className="project_facts mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {p.facts.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-line bg-surface-2 px-3 py-2.5"
                      >
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                          {item.label}
                        </dt>
                        <dd className="mt-0.5 text-[14px] font-semibold leading-snug">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {/* About */}
                <h3 className="mb-2.5 mt-6 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  About the project
                </h3>
                <div className="grid gap-3 text-[15.5px] leading-relaxed">
                  {(p.about ?? [p.summary]).map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>

                {/* How it works */}
                {p.flow && (
                  <>
                    <h3 className="mb-3 mt-6 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                      How it works
                    </h3>
                    <ol className="project_flow relative grid gap-3">
                      <span
                        aria-hidden
                        className="absolute bottom-4 left-[13px] top-4 w-px bg-line"
                      />
                      {p.flow.map((step, index) => (
                        <li
                          key={step}
                          className="relative flex items-center gap-3 text-[15px]"
                        >
                          <span className="grid h-[27px] w-[27px] shrink-0 place-items-center rounded-full border border-line bg-surface-2 font-mono text-[12px] font-semibold text-accent">
                            {index + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </>
                )}

                {/* Tricky part */}
                {p.story && (
                  <div className="project_story mt-6 rounded-2xl border-l-[3px] border-accent bg-surface-2 px-4 py-3.5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-accent">
                      {p.story.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed">
                      {p.story.text}
                    </p>
                  </div>
                )}

                <h3 className="mb-2.5 mt-6 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  What I built
                </h3>
                <ul className="ml-[18px] grid list-disc gap-1.5 text-[15px]">
                  {p.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-2.5 md:sticky md:top-5 md:self-start">
                <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  Stack
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                {(p.live || p.code) && (
                  <h3 className="mt-3 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                    Links
                  </h3>
                )}
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary justify-center"
                  >
                    Live site <LuArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                )}
                {p.code && (
                  <a
                    href={p.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost justify-center"
                  >
                    <LuGithub className="h-4 w-4" aria-hidden /> Source code
                  </a>
                )}
                {/* Private case study */}
                {p.caseStudy && (
                  <div className="project_private mt-3 rounded-2xl border border-line bg-surface-2 p-4">
                    <p className="flex items-center gap-2 text-[14px] font-semibold">
                      <LuLock className="h-4 w-4 text-accent" aria-hidden />
                      Private client project
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                      The code and the client&apos;s data are private, so
                      there&apos;s no live link or repo. The image is an
                      illustration with sample data. I&apos;m happy to walk
                      you through how it works on a call.
                    </p>
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="btn-primary mt-3 w-full justify-center"
                    >
                      <LuMessageCircle className="h-4 w-4" aria-hidden /> Ask
                      for a walkthrough
                    </a>
                  </div>
                )}
                {!p.code && p.type === "client" && !p.caseStudy && (
                  <p className="text-[13px] text-muted">
                    Client project: the code is private.
                  </p>
                )}
                {!p.live && p.status && (
                  <p className="text-[13px] text-muted">
                    Live demo coming soon.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
