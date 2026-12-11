import Navbar from "./components/Navbar";
import TechnicalNetworkBackground from "./components/TechnicalNetworkBackground";
import Hero from "./components/Hero";
import About from "./components/About";
import Timeline from "./components/Timeline";
import FeaturedProjects from "./components/FeaturedProjects";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#0A1F45] text-[#F7FBFF]">
      <TechnicalNetworkBackground />
      <Navbar />
      <main className="relative z-10 flex-1">
        <Hero />
        <About />
        <Timeline />
        <FeaturedProjects />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
