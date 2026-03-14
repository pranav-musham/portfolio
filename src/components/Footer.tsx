"use client";

import { motion } from "framer-motion";
import { LucideGithub, LucideLinkedin, Mail, Heart } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    icon: <LucideGithub size={18} />,
    href: "https://github.com/pranav-musham",
    label: "GitHub",
  },
  {
    icon: <LucideLinkedin size={18} />,
    href: "https://linkedin.com/in/pranavsaimusham",
    label: "LinkedIn",
  },
  {
    icon: <Mail size={18} />,
    href: "mailto:pranavsaimusham@gmail.com",
    label: "Email",
  },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span className="text-2xl font-bold text-indigo-600">
              PSM
            </span>
          </motion.div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  social.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={social.label}
                className="p-2.5 rounded-full border border-slate-200 hover:border-indigo-300 bg-slate-50 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-all duration-200"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px border-slate-200 border-t" />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} Pranav Sai Musham. All rights
              reserved.
            </p>
            <span className="hidden sm:inline text-slate-300">·</span>
            <p className="flex items-center gap-1">
              Built with{" "}
              <Heart size={11} className="text-rose-500 fill-rose-500 mx-0.5" />{" "}
              using Next.js &amp; Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
