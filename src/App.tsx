import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import BootSequence from "./components/BootSequence";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import TerminalSection from "./components/TerminalSection";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import Konami from "./components/Konami";
import { useReducedMotion } from "./lib/useMediaQuery";
import { startSmoothScroll, stopSmoothScroll } from "./lib/scroll";

function Atmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-electric/[0.05] blur-[120px]" />
      <div className="absolute -right-32 top-10 h-[380px] w-[380px] rounded-full bg-neon/[0.05] blur-[120px]" />
      <div className="absolute bottom-0 left-1/2 h-[320px] w-[520px] -translate-x-1/2 rounded-full bg-plasma/[0.04] blur-[130px]" />
      <div className="scanlines absolute inset-0 opacity-40" />
      <div className="noise absolute inset-0" />
      <div className="vignette absolute inset-0" />
    </div>
  );
}

export default function App() {
  const [booted, setBooted] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!booted) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }

    document.body.style.overflow = "";

    if (!reduced) {
      startSmoothScroll();
    }
    return () => stopSmoothScroll();
  }, [booted, reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-ink text-body">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Atmosphere />
        <Cursor />
        <Konami />

        {!booted && <BootSequence onDone={() => setBooted(true)} />}

        <div className={booted ? "relative z-10" : "pointer-events-none relative z-10"}>
          <Nav onOpenPalette={() => setPaletteOpen(true)} />

          <main id="main">
            <Hero />
            <About />
            <TerminalSection />
            <Projects />
            <Timeline />
            <Experience />
            <Skills />
            <Achievements />
            <Contact />
          </main>

          <Footer />
        </div>

        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </div>
    </MotionConfig>
  );
}
