import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";

export const metadata: Metadata = {
  title: "Uses",
  description: "The tools and stack I use to build things.",
};

const groups = [
  {
    title: "Frontend",
    items: [
      "Next.js and React, TypeScript wherever I can",
      "Tailwind CSS for styling",
      "Motion for animation",
      "Redux Toolkit and TanStack Query for state and data",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js with Express",
      "PostgreSQL and MongoDB",
      "Prisma, NeonDB and Supabase",
    ],
  },
  {
    title: "Tooling",
    items: [
      "Git and GitHub",
      "ESLint and Prettier",
      "npm on Node 26",
      "Vercel for hosting",
    ],
  },
  {
    title: "At work",
    items: [
      "HubSpot CMS themes and modules",
      "HubSpot APIs, CRM UI cards and serverless functions",
    ],
  },
];

export default function Uses() {
  return (
    <main
      id="top"
      tabIndex={-1}
      className="mx-auto max-w-site px-4 pb-20 pt-28 outline-none sm:px-6"
    >
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
      >
        <LuArrowLeft className="h-4 w-4" aria-hidden /> Back home
      </Link>
      <p className="eyebrow">Uses</p>
      <h1 className="mt-2 text-[clamp(32px,4.6vw,56px)] font-extrabold leading-[1.05] tracking-[-0.045em]">
        What I build with
      </h1>
      <p className="mt-3 max-w-[560px] text-muted">
        The tools I reach for most, in my own projects and at work.
      </p>

      <div className="mt-10 grid gap-[18px] md:grid-cols-2">
        {groups.map((g) => (
          <section key={g.title} className="glass p-5 sm:p-6">
            <h2 className="mb-3 font-bold">{g.title}</h2>
            <ul className="grid gap-1.5 text-[15px] text-muted">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
