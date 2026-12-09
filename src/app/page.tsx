import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/hero/Hero";
import HubSpot from "@/components/HubSpot";
import Projects from "@/components/projects/Projects";
import Stack from "@/components/Stack";
import { getRepoCount } from "@/lib/github";

export default async function Home() {
  const repoCount = await getRepoCount();

  return (
    <main
      id="top"
      tabIndex={-1}
      className="mx-auto max-w-site px-4 outline-none sm:px-6"
    >
      <Hero repoCount={repoCount} />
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
