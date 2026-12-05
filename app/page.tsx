import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import FloatingCLI from "@/components/FloatingCLI";
import NeuralBackground from "@/components/NeuralBackground";

export default function Home() {
  return (
    <main className="relative grid-bg overflow-x-clip">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <NeuralBackground />
      <div id="main-content" className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </div>
      <FloatingCLI />
    </main>
  );
}
