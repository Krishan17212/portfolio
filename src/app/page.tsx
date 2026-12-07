import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/hero/Hero";
import HubSpot from "@/components/HubSpot";
import Projects from "@/components/projects/Projects";
import Stack from "@/components/Stack";

export default function Home() {
  return (
    <main
      id="top"
      tabIndex={-1}
      className="mx-auto max-w-site px-4 outline-none sm:px-6"
    >
      <Hero />
      <About />
      <Projects />
      <HubSpot />
      <Experience />
      <Stack />
      <Contact />
      <Footer />
    </main>
  );
}
