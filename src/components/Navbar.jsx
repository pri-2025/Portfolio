import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile";

const navItems = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "featured-projects", label: "Featured" },
  { id: "all-projects", label: "Projects" },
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
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...navItems.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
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
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E7E2DA] shadow-[0_1px_12px_rgba(28,25,23,0.04)]"
          : "bg-[#FAF8F5]/75 border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between"
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("hero");
          }}
          className="group flex items-center gap-2.5 text-[#1C1917] focus-visible:rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-[#EDE9FE] border border-[#DDD6FE] flex items-center justify-center font-serif text-sm font-semibold text-[#6D28D9] group-hover:bg-[#6D28D9] group-hover:text-white transition-colors">
            {profile.initials}
          </span>
          <span className="font-serif text-lg font-medium tracking-tight">
            {profile.name}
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
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#EDE9FE] text-[#5B21B6]"
                      : "text-[#57534E] hover:text-[#1C1917] hover:bg-[#F3EFEA]"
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
          className="md:hidden p-2 rounded-lg text-[#1C1917] hover:bg-[#F3EFEA] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-[#FAF8F5] border-b border-[#E7E2DA] px-5 pb-5 pt-2"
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
                    className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#EDE9FE] text-[#5B21B6]"
                        : "text-[#57534E] hover:bg-[#F3EFEA] hover:text-[#1C1917]"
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
