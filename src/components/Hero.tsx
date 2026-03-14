"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Phone, Download } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const [photoError, setPhotoError] = useState(false);

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 bg-white"
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(100,116,139,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,0.8) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text content */}
        <div className="text-center lg:text-left">
          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-4"
          >
            <span className="text-slate-900">Pranav Sai</span>
            <br />
            <span className="text-slate-900">
              Musham
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl font-medium text-slate-500 mb-6"
          >
            Software Engineer
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-slate-500 text-base leading-relaxed mb-10"
          >
            M.S. Computer Science @ Indiana University Indianapolis. Building
            scalable systems, intelligent applications, and shipping products that
            make a difference.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-12"
          >
            <motion.button
              onClick={scrollToProjects}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base shadow-sm transition-all duration-200 cursor-pointer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              View Projects
            </motion.button>
            <motion.button
              onClick={scrollToContact}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border-2 border-slate-300 hover:border-orange-400 text-slate-700 hover:text-orange-600 font-semibold text-base transition-all duration-200 cursor-pointer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch
            </motion.button>
            <motion.a
              href="/resume.pdf"
              download="Pranav_Sai_Musham_Resume.pdf"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border-2 border-orange-200 hover:border-orange-400 bg-orange-50 hover:bg-orange-100 text-orange-600 font-semibold text-base transition-all duration-200 inline-flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <Download size={18} />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex items-center justify-center lg:justify-start gap-5"
          >
            {[
              {
                icon: <Github size={20} />,
                href: "https://github.com/pranav-musham",
                label: "GitHub",
              },
              {
                icon: <Linkedin size={20} />,
                href: "https://linkedin.com/in/pranavsaimusham",
                label: "LinkedIn",
              },
              {
                icon: <Mail size={20} />,
                href: "mailto:pranavsaimusham@gmail.com",
                label: "Email",
              },
              {
                icon: <Phone size={20} />,
                href: "tel:3174388200",
                label: "Phone",
              },
            ].map((social) => (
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
                className="p-2.5 rounded-full border border-slate-200 hover:border-blue-400 bg-white text-slate-500 hover:text-blue-600 shadow-sm transition-all duration-200"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Right: Photo (large screens only) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:flex justify-center items-center"
        >
          {!photoError ? (
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-200/50 to-orange-200/50 blur-3xl scale-110" />
              <Image
                src="/photo1.png"
                alt="Pranav Sai Musham"
                width={380}
                height={380}
                className="relative rounded-full ring-2 ring-blue-200 object-cover"
                onError={() => setPhotoError(true)}
                priority
              />
            </div>
          ) : (
            <div className="w-[380px] h-[380px] rounded-full bg-gradient-to-br from-blue-50 to-orange-50 border border-slate-200 flex items-center justify-center">
              <span className="text-8xl font-bold bg-gradient-to-br from-blue-600 to-orange-500 bg-clip-text text-transparent">
                PS
              </span>
            </div>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-slate-400 cursor-pointer"
          onClick={() =>
            document
              .querySelector("#about")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
