import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-background bg-grid-pattern text-zinc-100">
      <Navbar />
      <div className="flex-1">
        <Hero />
        <InteractiveTerminal />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
