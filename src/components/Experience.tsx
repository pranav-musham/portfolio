"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import Image from "next/image";

const experiences = [
  {
    company: "WFYI Public Media",
    logo: "/wfyi-logo.png",
    role: "Software Engineer Intern",
    location: "Indianapolis, IN",
    period: "Sep 2025 – Dec 2025",
    type: "Internship",
    color: "from-indigo-500 to-purple-500",
    dotColor: "bg-indigo-500",
    bullets: [
      "Reduced UI render latency by 18% by rebuilding ATSC 3.0 streaming platform with optimized Redux state flows using React.js and TypeScript.",
      "Achieved 99.99% message delivery by implementing WebSocket pipelines backed by Apache Kafka.",
      "Slashed deployment incidents by 35% with zero-downtime releases using Docker and Kubernetes on AWS.",
    ],
    tech: ["React.js", "TypeScript", "Redux", "WebSockets", "Kafka", "Docker", "Kubernetes", "AWS"],
  },
  {
    company: "Virtusa Consulting Services",
    logo: "/virtusa.png",
    role: "Associate Software Engineer",
    location: "Hyderabad, India",
    period: "Jun 2022 – Jul 2024",
    type: "Full-time",
    color: "from-purple-500 to-pink-500",
    dotColor: "bg-purple-500",
    bullets: [
      "Scaled platform to 10,000+ concurrent users at 99.8% uptime with Spring Boot microservices architecture.",
      "Reduced API latency by 46% through query optimization across PostgreSQL, MySQL, and MongoDB.",
      "Designed GraphQL schemas eliminating client over-fetching and reducing bandwidth consumption.",
      "Mitigated 60% of security vulnerabilities by implementing JWT, OAuth2, and RBAC.",
      "Compressed release cycles by 40% using Jenkins CI/CD pipelines with automated testing.",
    ],
    tech: ["Spring Boot", "Java", "GraphQL", "PostgreSQL", "MongoDB", "JWT", "OAuth2", "Jenkins", "CI/CD"],
  },
  {
    company: "Virtusa Consulting Services",
    logo: "/virtusa.png",
    role: "Software Engineer Intern",
    location: "Hyderabad, India",
    period: "Dec 2021 – Mar 2022",
    type: "Internship",
    color: "from-pink-500 to-rose-500",
    dotColor: "bg-pink-500",
    bullets: [
      "Reduced feature development effort by 40% by building a reusable React.js component library.",
      "Prevented 75+ production defects per release with automated testing using Selenium, Jest, and JUnit.",
      "Raised team efficiency by 25% by establishing structured Git workflows and code review processes.",
    ],
    tech: ["React.js", "JavaScript", "Selenium", "Jest", "JUnit", "Git"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-600 text-sm font-semibold tracking-widest uppercase mb-3">
            My journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Work Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-300 via-purple-300 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-4 top-6 w-4 h-4 rounded-full ${exp.dotColor} border-2 border-white shadow-md hidden sm:block`}
                  style={{ transform: "translateX(-50%)" }}
                />

                {/* Card */}
                <div className="group p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div className="flex items-start gap-4">
                      {/* Company Logo */}
                      <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden p-1">
                        <Image
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          width={40}
                          height={40}
                          className="object-contain"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Briefcase size={13} className="text-slate-400" />
                          <span className="bg-indigo-50 text-indigo-600 border border-indigo-200 text-xs rounded-full px-2 py-0.5 font-medium">
                            {exp.type}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                        <p
                          className={`text-base font-semibold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}
                        >
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1 flex-shrink-0">
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                        <Calendar size={13} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                        <MapPin size={13} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-2.5 mb-5">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                        <span
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gradient-to-r ${exp.color}`}
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-600 text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
