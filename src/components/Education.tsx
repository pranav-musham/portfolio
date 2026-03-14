"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, BookOpen, Star } from "lucide-react";
import Image from "next/image";

const education = [
  {
    degree: "M.S. in Computer Science",
    school: "Indiana University Indianapolis",
    shortSchool: "IUI",
    logo: "/iu-logo.png",
    gpa: "3.68 / 4.0",
    period: "Aug 2024 – May 2026",
    status: "In Progress",
    gradient: "from-indigo-500 to-purple-500",
    statusColor: "bg-indigo-50 text-indigo-600 border-indigo-200",
    coursework: [
      "Cloud Computing",
      "Data Visualizations",
      "Machine Learning",
      "Security Engineering",
    ],
    roles: [
      "Graduate TA – Intro to Computers",
      "Graduate TA – Data Analysis",
      "Graduate TA – Intro to Databases",
      "Graduate TA – Web DB Development",
    ],
  },
  {
    degree: "B.Tech in Computer Science",
    school: "Sreenidhi Institute of Science and Technology",
    shortSchool: "SNIST",
    logo: "/snist-logo.png",
    gpa: "3.3 / 4.0",
    period: "Aug 2018 – May 2022",
    status: "Completed",
    gradient: "from-purple-500 to-pink-500",
    statusColor: "bg-green-50 text-green-600 border-green-200",
    coursework: [
      "Algorithm Design & Analysis",
      "Object-Oriented Programming",
      "Computer Networks",
      "Operating Systems",
    ],
    roles: [],
  },
];

type EducationItem = (typeof education)[0];

function EducationCard({ edu, idx }: { edu: EducationItem; idx: number }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.div
      key={edu.degree}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: idx * 0.1 }}
      className="group p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        {/* Logo or fallback icon */}
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden">
          {!logoError ? (
            <div className="w-full h-full bg-slate-50 border border-slate-200 flex items-center justify-center p-1">
              <Image
                src={edu.logo}
                alt={`${edu.shortSchool} logo`}
                width={40}
                height={40}
                className="object-contain"
                onError={() => setLogoError(true)}
              />
            </div>
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${edu.gradient} flex items-center justify-center`}
            >
              <GraduationCap size={22} className="text-white" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-grow">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">
                {edu.degree}
              </h3>
              <p
                className={`text-base font-semibold bg-gradient-to-r ${edu.gradient} bg-clip-text text-transparent`}
              >
                {edu.school}
              </p>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-2 flex-shrink-0">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${edu.statusColor}`}
              >
                {edu.status}
              </span>
            </div>
          </div>

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-4 mb-5 text-sm text-slate-500">
            <div className="flex items-center gap-1.5">
              <Calendar size={13} />
              <span>{edu.period}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star size={13} className="text-yellow-500" />
              <span className="text-slate-700 font-medium">GPA: {edu.gpa}</span>
            </div>
          </div>

          {/* Coursework */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={14} className="text-slate-400" />
              <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">
                Key Coursework
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {edu.coursework.map((course) => (
                <span
                  key={course}
                  className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 text-xs font-medium"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          {/* Roles / TA */}
          {edu.roles.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className={`w-1 h-4 rounded-full bg-gradient-to-b ${edu.gradient}`}
                />
                <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">
                  Teaching Assistant Roles
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {edu.roles.map((role) => (
                  <div
                    key={role}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <span className="w-1 h-1 rounded-full bg-indigo-500 flex-shrink-0" />
                    {role}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-600 text-sm font-semibold tracking-widest uppercase mb-3">
            Academic background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Education
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-6">
          {education.map((edu, idx) => (
            <EducationCard key={edu.degree} edu={edu} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
