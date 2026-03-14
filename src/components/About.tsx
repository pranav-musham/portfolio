"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Code2 } from "lucide-react";
import Image from "next/image";

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Built", value: "10+" },
  { label: "Technologies", value: "40+" },
  { label: "GPA", value: "3.68" },
];

const highlights = [
  {
    icon: <MapPin size={18} />,
    label: "Location",
    value: "Indianapolis, IN, USA",
  },
  {
    icon: <GraduationCap size={18} />,
    label: "Degree",
    value: "M.S. Computer Science, IUI",
  },
  {
    icon: <Briefcase size={18} />,
    label: "Experience",
    value: "Software Engineer & Intern roles",
  },
  {
    icon: <Code2 size={18} />,
    label: "Focus",
    value: "AI/ML, Full-Stack, Cloud",
  },
];

export default function About() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-600 text-sm font-semibold tracking-widest uppercase mb-3">
            Get to know me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:justify-start"
          >
            {!photoError ? (
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 blur-2xl scale-105" />
                <Image
                  src="/photo2.png"
                  alt="Pranav Sai Musham"
                  width={420}
                  height={500}
                  className="relative rounded-2xl ring-1 ring-slate-200 object-cover"
                  onError={() => setPhotoError(true)}
                />
              </div>
            ) : (
              <div className="w-[420px] h-[500px] rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-slate-200 flex items-center justify-center">
                <span className="text-9xl font-bold bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  PS
                </span>
              </div>
            )}
          </motion.div>

          {/* Right: Bio + highlights + stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-slate-600 text-base leading-relaxed">
              I&apos;m a{" "}
              <span className="text-indigo-600 font-medium">
                Full Stack Developer
              </span>{" "}
              with 3+ years of experience building end-to-end web applications —
              from pixel-perfect frontends to robust, scalable backends. I&apos;m
              currently pursuing my M.S. in Computer Science at Indiana
              University Indianapolis.
            </p>
            <p className="text-slate-600 leading-relaxed">
              I&apos;ve shipped production-grade systems across the full stack:
              React, Next.js, and TypeScript on the frontend;{" "}
              <span className="text-slate-900 font-medium">
                Node.js, FastAPI, and Spring Boot
              </span>{" "}
              on the backend; and PostgreSQL, MongoDB, and Redis for data
              persistence. I&apos;m equally comfortable designing REST and
              GraphQL APIs as I am crafting responsive, accessible UIs.
            </p>
            <p className="text-slate-600 leading-relaxed">
              At{" "}
              <span className="text-slate-900 font-medium">WFYI Public Media</span>,
              I rebuilt a live-streaming platform with optimized Redux state
              flows and WebSocket pipelines, achieving 99.99% message delivery.
              At{" "}
              <span className="text-slate-900 font-medium">
                Virtusa Consulting Services
              </span>
              , I architected microservices supporting 10,000+ concurrent users
              and reduced API latency by 46% through targeted query optimization.
            </p>

            {/* Info grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 shadow-sm"
                >
                  <span className="text-indigo-500 flex-shrink-0">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">
                      {item.label}
                    </p>
                    <p className="text-sm text-slate-800 font-medium">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all duration-300 group overflow-hidden"
                >
                  <p className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
