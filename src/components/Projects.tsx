"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Image from "next/image";

interface Project {
  title: string;
  description: string;
  screenshot: string | null;
  github: string;
  live: string | null;
  tech: string[];
  placeholderGradient: string;
  badge: string;
  metrics: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    title: "Clinical Documentation Assistant",
    description:
      "AI-powered system that transforms physician audio recordings into structured SOAP notes. Reduced documentation burden by 90% using Whisper for speech recognition and Gemini for medical entity extraction.",
    screenshot: "/clinical-assistant.png",
    github: "https://github.com/pranav-musham/clinical-document-assistant",
    live: "https://clinical-document-assistant.vercel.app",
    tech: ["FastAPI", "React", "Whisper", "Gemini", "Python"],
    placeholderGradient: "from-indigo-100 to-purple-100",
    badge: "border-indigo-200 text-indigo-600 bg-indigo-50",
    metrics: [
      { label: "Doc burden reduction", value: "90%" },
      { label: "Medical entity accuracy", value: "95%" },
      { label: "API latency", value: "<200ms" },
    ],
  },
  {
    title: "AI Budget Planner",
    description:
      "Progressive web app that scans receipts using adaptive OpenCV pipeline and categorizes expenses automatically. Improved OCR accuracy from 25% to 92%, cutting expense reporting errors by 85%.",
    screenshot: "/ai-budget-planner.png",
    github: "https://github.com/pranav-musham/ai-budget-planner",
    live: "https://ai-budget-planner-indol.vercel.app",
    tech: ["Spring Boot", "Angular", "PWA", "OpenCV", "Java"],
    placeholderGradient: "from-purple-100 to-pink-100",
    badge: "border-purple-200 text-purple-600 bg-purple-50",
    metrics: [
      { label: "Reporting error reduction", value: "85%" },
      { label: "OCR accuracy", value: "92%" },
      { label: "Processing overhead cut", value: "95%" },
    ],
  },
  {
    title: "Quiz Generator Platform",
    description:
      "Multilingual quiz generation platform using Llama 3.1 via Groq with RAG pipeline. Generates quizzes across 12 languages and 5 question types in under 15 seconds, sustaining 100+ concurrent users.",
    screenshot: "/quiz-generator.png",
    github: "https://github.com/pranav-musham/quiz-generator",
    live: "https://quiz-generator-virid.vercel.app",
    tech: ["SvelteKit", "Express", "Groq API", "Llama 3.1", "RAG"],
    placeholderGradient: "from-cyan-100 to-teal-100",
    badge: "border-cyan-200 text-cyan-600 bg-cyan-50",
    metrics: [
      { label: "Languages supported", value: "12" },
      { label: "Generation time", value: "<15s" },
      { label: "Concurrent users", value: "100+" },
    ],
  },
];

function ProjectCard({ project, idx }: { project: Project; idx: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      className="group relative flex flex-col rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-200 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      {/* Screenshot */}
      <div className="relative w-full h-44 overflow-hidden flex-shrink-0">
        {project.screenshot && !imgError ? (
          <Image
            src={project.screenshot}
            alt={`${project.title} screenshot`}
            fill
            className="object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${project.placeholderGradient} flex items-center justify-center`}
          >
            <span className="text-5xl font-bold text-slate-300">
              {project.title.charAt(0)}
            </span>
          </div>
        )}
        {/* Subtle bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white/60 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col flex-grow p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-base font-bold text-slate-900 leading-tight pr-2">
            {project.title}
          </h3>
          <div className="flex items-center gap-2 flex-shrink-0">
            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg bg-slate-100 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 border border-slate-200 transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github size={16} />
              </motion.a>
            )}
            {project.live && (
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Demo"
                className="p-2 rounded-lg bg-slate-100 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 border border-slate-200 transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ExternalLink size={16} />
              </motion.a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-grow">
          {project.description}
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="text-center p-2 rounded-lg bg-slate-50 border border-slate-100"
            >
              <p className="text-sm font-bold text-slate-900">{metric.value}</p>
              <p className="text-xs text-slate-500 leading-tight mt-0.5">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border ${project.badge}`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden bg-slate-50">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-600 text-sm font-semibold tracking-widest uppercase mb-3">
            What I&apos;ve built
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} idx={idx} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/pranav-musham"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-slate-200 hover:border-indigo-300 bg-white text-slate-600 hover:text-indigo-600 text-sm font-medium transition-all duration-200"
          >
            <Github size={16} />
            View all projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
