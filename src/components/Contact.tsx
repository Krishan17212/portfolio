"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  LuCheck,
  LuGithub,
  LuLinkedin,
  LuLoader2,
  LuMail,
} from "react-icons/lu";
import { inView, reveal } from "@/lib/motion";
import { LINKS } from "@/data/portfolio";

type Field = "user_name" | "user_email" | "user_message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

// Web3Forms access key (safe to be public, the inbox is set in the Web3Forms dashboard)
const ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
  "cbaec205-4087-4b8a-aef5-cb5f4781de08";

const LIMITS = { name: [2, 60], message: [20, 2000] } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COOLDOWN_MS = 30_000;
const EMPTY: Values = { user_name: "", user_email: "", user_message: "" };

const validate = (v: Values): Errors => {
  const e: Errors = {};
  const name = v.user_name.trim();
  const email = v.user_email.trim();
  const msg = v.user_message.trim();
  if (!name) e.user_name = "Please enter your name.";
  else if (name.length < LIMITS.name[0]) e.user_name = "Name looks too short.";
  else if (name.length > LIMITS.name[1])
    e.user_name = `Keep it under ${LIMITS.name[1]} characters.`;
  if (!email) e.user_email = "Please enter your email so I can reply.";
  else if (!EMAIL_RE.test(email))
    e.user_email = "That email doesn't look right.";
  if (!msg) e.user_message = "Please write a message.";
  else if (msg.length < LIMITS.message[0])
    e.user_message = `A little more detail please (at least ${LIMITS.message[0]} characters).`;
  else if (msg.length > LIMITS.message[1])
    e.user_message = `Please keep it under ${LIMITS.message[1]} characters.`;
  return e;
};

const field =
  "w-full rounded-2xl border bg-surface-2 px-3.5 py-3 outline-none transition placeholder:text-muted/70 focus:ring-[3px]";
const fieldState = (bad: boolean) =>
  bad
    ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20"
    : "border-line focus:border-accent focus:ring-accent-soft";

const FieldError = ({ id, msg }: { id: string; msg?: string }) => {
  return (
    <span
      id={id}
      className="min-h-[18px] text-[12.5px] font-medium text-rose-600 dark:text-rose-400"
      aria-live="polite"
    >
      {msg}
    </span>
  );
};

const Contact = () => {
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const lastSent = useRef(0);
  const refs = {
    user_name: useRef<HTMLInputElement>(null),
    user_email: useRef<HTMLInputElement>(null),
    user_message: useRef<HTMLTextAreaElement>(null),
  };

  const errors = validate(values);
  const show = (f: Field) => (touched[f] ? errors[f] : undefined);
  const msgLen = values.user_message.trim().length;

  const change =
    (f: Field) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [f]: e.target.value }));
      setSuccess(false);
      setError(false);
    };
  const blur = (f: Field) => () => setTouched((t) => ({ ...t, [f]: true }));

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    setTouched({ user_name: true, user_email: true, user_message: true });
    const bad = (Object.keys(refs) as Field[]).find((f) => errors[f]);
    if (bad) return refs[bad].current?.focus();
    // Bot filled the hidden field
    if (honeypot) return setSuccess(true);
    if (Date.now() - lastSent.current < COOLDOWN_MS) return setSuccess(true);
    setLoading(true);
    const name = values.user_name.trim();
    const email = values.user_email.trim();
    const message = values.user_message.trim();

    // Save to the database first, so the message is kept even if the email fails
    let savedId = "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (data.success) savedId = data.id;
    } catch (err) {
      console.error(err);
    }

    // Email it through Web3Forms
    let emailed = false;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New message from ${name} (portfolio)`,
          from_name: "Portfolio contact form",
          name,
          email,
          message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      emailed = true;
    } catch (err) {
      console.error(err);
    }

    if (savedId && emailed) {
      fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: savedId }),
      }).catch(() => {});
    }

    if (savedId || emailed) {
      lastSent.current = Date.now();
      setValues(EMPTY);
      setTouched({});
      setSuccess(true);
    } else {
      setError(true);
    }
    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="pt-[120px]"
      aria-labelledby="contact-title"
    >
      <motion.div
        variants={reveal}
        {...inView}
        className="glass grid gap-8 p-[22px] sm:p-9 md:grid-cols-[1fr_1.3fr]"
      >
        <div>
          <span className="eyebrow">Contact</span>
          <h2
            id="contact-title"
            className="mb-3 mt-2.5 text-[clamp(34px,4.6vw,56px)] font-extrabold leading-[1.02] tracking-[-0.045em]"
          >
            Let&apos;s build something <span className="text-grad">great.</span>
          </h2>
          <p className="text-muted">
            Hiring for a frontend or full-stack role, or need help with HubSpot?
            I usually reply within a day.
          </p>
          <div className="mt-[22px] flex flex-wrap gap-2">
            <a
              className="btn-ghost"
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LuLinkedin className="h-4 w-4" aria-hidden /> LinkedIn
            </a>
            <a
              className="btn-ghost"
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LuGithub className="h-4 w-4" aria-hidden /> GitHub
            </a>
          </div>
        </div>

        <form
          onSubmit={send}
          noValidate
          className="grid gap-1.5"
          aria-describedby="contact-title"
        >
          {/* Honeypot */}
          <input
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />
          <div className="grid gap-x-3 gap-y-1.5 sm:grid-cols-2">
            <label className="grid gap-1.5 text-[13px] font-medium text-muted">
              Name
              <input
                ref={refs.user_name}
                name="user_name"
                value={values.user_name}
                onChange={change("user_name")}
                onBlur={blur("user_name")}
                maxLength={LIMITS.name[1]}
                autoComplete="name"
                placeholder="Jane from Acme"
                aria-invalid={!!show("user_name")}
                aria-describedby="err-name"
                className={`${field} ${fieldState(!!show("user_name"))}`}
              />
              <FieldError id="err-name" msg={show("user_name")} />
            </label>
            <label className="grid gap-1.5 text-[13px] font-medium text-muted">
              Email
              <input
                ref={refs.user_email}
                name="user_email"
                type="email"
                inputMode="email"
                value={values.user_email}
                onChange={change("user_email")}
                onBlur={blur("user_email")}
                maxLength={120}
                autoComplete="email"
                placeholder="jane@acme.com"
                aria-invalid={!!show("user_email")}
                aria-describedby="err-email"
                className={`${field} ${fieldState(!!show("user_email"))}`}
              />
              <FieldError id="err-email" msg={show("user_email")} />
            </label>
          </div>
          <label className="grid gap-1.5 text-[13px] font-medium text-muted">
            <span className="flex justify-between">
              Message
              <span
                className={
                  msgLen > LIMITS.message[1]
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-muted/80"
                }
                aria-hidden
              >
                {msgLen}/{LIMITS.message[1]}
              </span>
            </span>
            <textarea
              ref={refs.user_message}
              name="user_message"
              rows={5}
              value={values.user_message}
              onChange={change("user_message")}
              onBlur={blur("user_message")}
              placeholder="We're hiring a frontend developer…"
              aria-invalid={!!show("user_message")}
              aria-describedby="err-message"
              className={`${field} ${fieldState(!!show("user_message"))} resize-y`}
            />
            <FieldError id="err-message" msg={show("user_message")} />
          </label>
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="submit"
              className="btn-primary disabled:opacity-70"
              disabled={loading}
            >
              {loading ? (
                <LuLoader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <LuMail className="h-4 w-4" aria-hidden />
              )}
              {loading ? "Sending…" : "Send message"}
            </button>
            <AnimatePresence mode="wait">
              {success && (
                <motion.span
                  key="ok"
                  role="status"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5 text-sm font-semibold text-green-600 dark:text-green-400"
                >
                  <LuCheck className="h-4 w-4" aria-hidden /> Sent! I&apos;ll
                  reply soon.
                </motion.span>
              )}
              {error && (
                <motion.span
                  key="err"
                  role="alert"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-sm font-semibold text-rose-600 dark:text-rose-400"
                >
                  Couldn&apos;t send right now. Please try again, or message me
                  on LinkedIn.
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;
