import About from "@/components/About";
import Hero from "@/components/hero/Hero";
import { NAV } from "@/data/portfolio";

// Remaining sections are filled in phase by phase; their ids are in place so the nav works.
const TODO = NAV.filter((n) => n.id !== "about");

export default function Home() {
  return (
    <main id="top" className="mx-auto max-w-site px-4 sm:px-6">
      <Hero />
      <About />
      {TODO.map(({ id }) => (
        <section key={id} id={id} className="min-h-[40vh]" />
      ))}
    </main>
  );
}
