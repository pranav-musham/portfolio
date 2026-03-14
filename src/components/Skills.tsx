"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    category: "Languages",
    color: "from-blue-500 to-cyan-500",
    iconBg: "bg-blue-50 text-blue-600",
    badgeClass: "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200",
    skills: ["Python", "JavaScript (ES6+)", "Java", "SQL", "TypeScript"],
  },
  {
    category: "AI / ML",
    color: "from-violet-500 to-purple-500",
    iconBg: "bg-violet-50 text-violet-600",
    badgeClass: "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-violet-50 hover:text-violet-600 hover:border-violet-200",
    skills: [
      "TensorFlow",
      "PyTorch",
      "Keras",
      "Scikit-learn",
      "OpenCV",
      "NLTK",
      "Hugging Face",
      "LangChain",
      "LangGraph",
      "RAG",
      "NLP",
      "Computer Vision",
      "OpenAI API",
      "Claude API",
      "Model Deployment",
    ],
  },
  {
    category: "Frontend",
    color: "from-cyan-500 to-teal-500",
    iconBg: "bg-cyan-50 text-cyan-600",
    badgeClass: "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-cyan-50 hover:text-cyan-600 hover:border-cyan-200",
    skills: [
      "React.js",
      "Redux Toolkit",
      "Next.js",
      "SvelteKit",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material-UI",
      "Responsive Design",
    ],
  },
  {
    category: "Backend",
    color: "from-green-500 to-emerald-500",
    iconBg: "bg-green-50 text-green-600",
    badgeClass: "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-green-50 hover:text-green-600 hover:border-green-200",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Flask",
      "Spring Boot",
      "RESTful APIs",
      "GraphQL",
      "tRPC",
      "Zod",
      "Microservices",
    ],
  },
  {
    category: "Databases",
    color: "from-orange-500 to-amber-500",
    iconBg: "bg-orange-50 text-orange-600",
    badgeClass: "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis",
      "Supabase",
      "Neon",
      "Vector Databases",
    ],
  },
  {
    category: "Cloud & DevOps",
    color: "from-sky-500 to-blue-500",
    iconBg: "bg-sky-50 text-sky-600",
    badgeClass: "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-sky-50 hover:text-sky-600 hover:border-sky-200",
    skills: [
      "AWS (EC2, S3, Lambda, SageMaker)",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "GitHub Actions",
      "CI/CD",
      "Prometheus",
      "Grafana",
      "Apache Kafka",
    ],
  },
  {
    category: "Data Science",
    color: "from-pink-500 to-rose-500",
    iconBg: "bg-pink-50 text-pink-600",
    badgeClass: "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200",
    skills: ["Pandas", "NumPy", "Matplotlib", "MLOps"],
  },
  {
    category: "Tools & Security",
    color: "from-indigo-500 to-purple-500",
    iconBg: "bg-indigo-50 text-indigo-600",
    badgeClass: "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200",
    skills: [
      "Git",
      "Agile/Scrum",
      "Playwright",
      "Postman",
      "JWT/OAuth2",
      "RBAC",
      "WebSockets",
      "Vercel",
      "Cloudflare Workers",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden bg-slate-50">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-600 text-sm font-semibold tracking-widest uppercase mb-3">
            What I work with
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Technical Skills
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.05 }}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-1 h-6 rounded-full bg-gradient-to-b ${cat.color}`}
                />
                <h3 className="text-slate-800 font-semibold text-sm uppercase tracking-wider">
                  {cat.category}
                </h3>
              </div>

              {/* Skills */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={itemVariants}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors duration-200 cursor-default ${cat.badgeClass}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
