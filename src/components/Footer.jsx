import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { profile } from "../data/profile";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#featured-projects", label: "Featured" },
  { href: "#all-projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F3EFEA] border-t border-[#E7E2DA] py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#E7E2DA]">
          <div>
            <a
              href="#hero"
              className="font-serif text-xl font-medium text-[#1C1917] hover:text-[#6D28D9] transition-colors"
            >
              {profile.name}
            </a>
            <p className="mt-1.5 text-sm text-[#57534E] max-w-md">
              {profile.footerClosing}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#57534E] hover:text-[#6D28D9] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#78716C]">
            © {currentYear} {profile.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-full text-[#57534E] hover:text-[#6D28D9] hover:bg-[#EDE9FE]/60 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full text-[#57534E] hover:text-[#6D28D9] hover:bg-[#EDE9FE]/60 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email"
              className="p-2 rounded-full text-[#57534E] hover:text-[#6D28D9] hover:bg-[#EDE9FE]/60 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            {profile.contact.leetcode && (
              <a
                href={profile.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="p-2 rounded-full text-[#57534E] hover:text-[#6D28D9] hover:bg-[#EDE9FE]/60 transition-colors"
              >
                <Code2 className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
