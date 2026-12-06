import { NAV, PROFILE } from "@/data/portfolio";

// Sections are filled in phase by phase; ids are in place so the nav already works.
export default function Home() {
  return (
    <main id="top" className="mx-auto max-w-site px-4 sm:px-6">
      <section className="flex flex-col items-center gap-5 py-24 text-center">
        <span className="glass inline-flex items-center gap-2 !rounded-full px-3.5 py-1.5 text-[13px] font-medium">
          <span className="status-dot" />
          Open to new roles
        </span>
        <h1 className="text-grad text-[clamp(50px,10vw,136px)] font-extrabold leading-[.95] tracking-[-0.055em]">{PROFILE.name}</h1>
        <p className="max-w-[620px] text-[17px] text-muted">{PROFILE.short}</p>
      </section>
      {NAV.map(({ id }) => (
        <section key={id} id={id} className="min-h-[40vh]" />
      ))}
    </main>
  );
}
