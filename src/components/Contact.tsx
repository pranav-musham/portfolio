"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

const contactLinks = [
  {
    icon: <Mail size={20} />,
    label: "Email",
    value: "pranavsaimusham@gmail.com",
    href: "mailto:pranavsaimusham@gmail.com",
    color: "hover:border-indigo-300 hover:text-indigo-600",
  },
  {
    icon: <Phone size={20} />,
    label: "Phone",
    value: "317-438-8200",
    href: "tel:3174388200",
    color: "hover:border-green-300 hover:text-green-600",
  },
  {
    icon: <Linkedin size={20} />,
    label: "LinkedIn",
    value: "linkedin.com/in/pranavsaimusham",
    href: "https://linkedin.com/in/pranavsaimusham",
    color: "hover:border-blue-300 hover:text-blue-600",
  },
  {
    icon: <Github size={20} />,
    label: "GitHub",
    value: "github.com/pranav-musham",
    href: "https://github.com/pranav-musham",
    color: "hover:border-purple-300 hover:text-purple-600",
  },
  {
    icon: <MapPin size={20} />,
    label: "Location",
    value: "Indianapolis, IN, USA",
    href: null,
    color: "hover:border-pink-300 hover:text-pink-600",
  },
];

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

function validate(data: FormState): FormErrors {
  const errs: FormErrors = {};
  if (!data.name.trim()) errs.name = "Name is required.";
  if (!data.email.trim()) errs.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errs.email = "Enter a valid email address.";
  if (!data.subject.trim()) errs.subject = "Subject is required.";
  if (!data.message.trim()) errs.message = "Message is required.";
  return errs;
}

const inputClass =
  "w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none text-slate-900 text-sm placeholder-slate-400 transition-colors duration-200";

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setServerMessage(data.message);
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setServerMessage(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setServerMessage("Network error. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-slate-50">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-200/60 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-indigo-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-indigo-600 text-sm font-semibold tracking-widest uppercase mb-3">
            Let&apos;s connect
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-500 text-base leading-relaxed max-w-xl mx-auto">
            I&apos;m actively looking for new opportunities. Whether you have a
            question, a project idea, or just want to say hello — my inbox is
            always open.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full text-left mb-10 bg-white border border-slate-200 shadow-sm rounded-2xl p-6 sm:p-8"
          noValidate
        >
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            {/* Name */}
            <div>
              <label className="block text-slate-500 uppercase text-xs tracking-wide mb-1.5">
                Name *
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>
            {/* Email */}
            <div>
              <label className="block text-slate-500 uppercase text-xs tracking-wide mb-1.5">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
                placeholder="john@example.com"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Subject */}
          <div className="mb-4">
            <label className="block text-slate-500 uppercase text-xs tracking-wide mb-1.5">
              Subject *
            </label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              className={inputClass}
              placeholder="Let's work together"
            />
            {errors.subject && (
              <p className="text-red-500 text-xs mt-1">{errors.subject}</p>
            )}
          </div>

          {/* Message */}
          <div className="mb-6">
            <label className="block text-slate-500 uppercase text-xs tracking-wide mb-1.5">
              Message *
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              className={`${inputClass} resize-none`}
              placeholder="Tell me about your project or opportunity..."
            />
            {errors.message && (
              <p className="text-red-500 text-xs mt-1">{errors.message}</p>
            )}
          </div>

          {/* Status Feedback */}
          <AnimatePresence>
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center gap-2 p-3 rounded-xl bg-green-50 border border-green-200 text-green-600 text-sm mb-4"
              >
                <CheckCircle size={16} className="flex-shrink-0" />
                {serverMessage}
              </motion.div>
            )}
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm mb-4"
              >
                <AlertCircle size={16} className="flex-shrink-0" />
                {serverMessage}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={status === "loading"}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-base shadow-sm transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
            whileHover={{ scale: status === "loading" ? 1 : 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {status === "loading" ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={18} />
                Send Message
              </>
            )}
          </motion.button>
        </motion.form>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid sm:grid-cols-2 gap-3"
        >
          {contactLinks.map((link, i) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`last:sm:col-span-2 last:sm:mx-auto last:sm:w-1/2`}
            >
              {link.href ? (
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={`flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md text-slate-500 transition-all duration-200 group ${link.color}`}
                >
                  <span className="flex-shrink-0 transition-colors duration-200">
                    {link.icon}
                  </span>
                  <div className="text-left min-w-0">
                    <p className="text-xs text-slate-400 uppercase tracking-wide font-medium mb-0.5">
                      {link.label}
                    </p>
                    <p className="text-sm font-medium text-slate-700 truncate">{link.value}</p>
                  </div>
                </a>
              ) : (
                <div
                  className={`flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md text-slate-500 transition-all duration-200 group ${link.color}`}
                >
                  <span className="flex-shrink-0 transition-colors duration-200">
                    {link.icon}
                  </span>
                  <div className="text-left min-w-0">
                    <p className="text-xs text-slate-400 uppercase tracking-wide font-medium mb-0.5">
                      {link.label}
                    </p>
                    <p className="text-sm font-medium text-slate-700 truncate">{link.value}</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
