import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { profile } from "../data/profile";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#featured-projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030B1C] border-t border-[#123B66] py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-7 border-b border-[#123B66]">
          <div>
            <a
              href="#hero"
              className="font-mono text-base font-semibold text-[#EAF6FF] hover:text-[#7DD3FC] transition-colors"
            >
              {profile.name}
              <span className="text-[#1D6FF2]">.dev</span>
            </a>
            <p className="mt-1 text-xs sm:text-sm text-[#6B93BE]">
              {profile.footerClosing}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs sm:text-sm text-[#9CC3E8] hover:text-[#7DD3FC] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#6B93BE]">
            © {currentYear} {profile.name}
          </p>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-md text-[#9CC3E8] hover:text-[#7DD3FC] hover:bg-[#071A35] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-md text-[#9CC3E8] hover:text-[#7DD3FC] hover:bg-[#071A35] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            {profile.contact.leetcode && (
              <a
                href={profile.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="p-2 rounded-md text-[#9CC3E8] hover:text-[#7DD3FC] hover:bg-[#071A35] transition-colors"
              >
                <Code2 className="w-4 h-4" />
              </a>
            )}
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email"
              className="p-2 rounded-md text-[#9CC3E8] hover:text-[#7DD3FC] hover:bg-[#071A35] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
