import { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { profile } from "../data/profile";

const navItems = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "featured-projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...navItems.map((item) => item.id), "all-projects"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id =
              entry.target.id === "all-projects"
                ? "featured-projects"
                : entry.target.id;
            setActiveId(id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-[#0A1F45]/90 backdrop-blur-md border-b border-[#235C9E]"
          : "bg-[#0A1F45]/70 border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between"
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("hero");
          }}
          className="group flex items-center gap-2.5 text-[#F7FBFF] focus-visible:rounded-md"
        >
          <span className="w-8 h-8 rounded-md bg-[#102F5E] border border-[#235C9E] group-hover:border-[#2079F0] flex items-center justify-center text-[#8ADFFF] transition-colors">
            <Terminal className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-mono text-sm font-medium tracking-tight">
            <span className="text-[#F7FBFF]">{profile.name}</span>
            <span className="text-[#2079F0]">.dev</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#2079F0]/15 text-[#8ADFFF] border border-[#2079F0]/30"
                      : "text-[#C0DDF8] hover:text-[#F7FBFF] hover:bg-[#102F5E] border border-transparent"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden p-2 rounded-md text-[#C0DDF8] hover:text-[#F7FBFF] hover:bg-[#102F5E] border border-[#235C9E] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-[#0A1F45] border-b border-[#235C9E] px-5 pb-5 pt-2"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`block px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#2079F0]/15 text-[#8ADFFF] border border-[#2079F0]/30"
                        : "text-[#C0DDF8] hover:bg-[#102F5E] hover:text-[#F7FBFF]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
