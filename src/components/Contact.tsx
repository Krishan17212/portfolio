"use client";

import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import { LuCheck, LuGithub, LuLinkedin, LuLoader2, LuMail } from "react-icons/lu";
import { inView, reveal } from "@/lib/motion";
import { LINKS } from "@/data/portfolio";

type Status = "idle" | "sending" | "sent" | "error";

// Same EmailJS env vars and field names as the old contact page, so the existing template keeps working.
const SERVICE = process.env.NEXT_PUBLIC_SERVICE_ID;
const TEMPLATE = process.env.NEXT_PUBLIC_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_PUBLIC_ID;

const field =
  "w-full rounded-2xl border border-line bg-surface-2 px-3.5 py-3 outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-[3px] focus:ring-accent-soft";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = form.current;
    if (!el || status === "sending") return;
    if (!el.checkValidity()) return el.reportValidity();
    if (!SERVICE || !TEMPLATE || !PUBLIC_KEY) {
      console.error("EmailJS env vars are missing (NEXT_PUBLIC_SERVICE_ID, NEXT_PUBLIC_TEMPLATE_ID, NEXT_PUBLIC_PUBLIC_ID).");
      return setStatus("error");
    }
    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE, TEMPLATE, el, { publicKey: PUBLIC_KEY });
      el.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="pt-[120px]" aria-labelledby="contact-title">
      <motion.div variants={reveal} {...inView} className="glass grid gap-8 p-[22px] sm:p-9 md:grid-cols-[1fr_1.3fr]">
        <div>
          <span className="eyebrow">Contact</span>
          <h2 id="contact-title" className="mb-3 mt-2.5 text-[clamp(34px,4.6vw,56px)] font-extrabold leading-[1.02] tracking-[-0.045em]">
            Let&apos;s build something <span className="text-grad">great.</span>
          </h2>
          <p className="text-muted">Hiring for a frontend or full-stack role, or need help with HubSpot? I usually reply within a day.</p>
          <div className="mt-[22px] flex flex-wrap gap-2">
            <a className="btn-ghost" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              <LuLinkedin className="h-4 w-4" aria-hidden /> LinkedIn
            </a>
            <a className="btn-ghost" href={LINKS.github} target="_blank" rel="noopener noreferrer">
              <LuGithub className="h-4 w-4" aria-hidden /> GitHub
            </a>
          </div>
        </div>

        <form ref={form} onSubmit={send} noValidate className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-[13px] font-medium text-muted">
              Name
              <input name="user_name" required autoComplete="name" placeholder="Jane from Acme" className={field} />
            </label>
            <label className="grid gap-1.5 text-[13px] font-medium text-muted">
              Email
              <input name="user_email" type="email" required autoComplete="email" placeholder="jane@acme.com" className={field} />
            </label>
          </div>
          <label className="grid gap-1.5 text-[13px] font-medium text-muted">
            Message
            <textarea name="user_message" rows={5} required placeholder="We're hiring a frontend developer…" className={`${field} resize-y`} />
          </label>
          <div className="flex flex-wrap items-center gap-3.5">
            <button type="submit" className="btn-primary disabled:opacity-70" disabled={status === "sending"}>
              {status === "sending" ? <LuLoader2 className="h-4 w-4 animate-spin" aria-hidden /> : <LuMail className="h-4 w-4" aria-hidden />}
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <AnimatePresence mode="wait">
              {status === "sent" && (
                <motion.span key="ok" role="status" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 text-sm font-semibold text-green-600 dark:text-green-400">
                  <LuCheck className="h-4 w-4" aria-hidden /> Sent! I&apos;ll reply soon.
                </motion.span>
              )}
              {status === "error" && (
                <motion.span key="err" role="alert" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                  Couldn&apos;t send. Please message me on LinkedIn.
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
