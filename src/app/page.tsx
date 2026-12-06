import About from "@/components/About";
import Experience from "@/components/Experience";
import Hero from "@/components/hero/Hero";
import HubSpot from "@/components/HubSpot";
import Projects from "@/components/projects/Projects";
import Stack from "@/components/Stack";

export default function Home() {
  return (
    <main id="top" className="mx-auto max-w-site px-4 sm:px-6">
      <Hero />
      <About />
      <Projects />
      <HubSpot />
      <Experience />
      <Stack />
      {/* Contact arrives in phase 5. */}
      <section id="contact" className="min-h-[40vh]" />
    </main>
  );
}
