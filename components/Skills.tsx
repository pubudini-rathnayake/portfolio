"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const skillCategories = [
  {
    label: "Languages",
    key: "languages" as const,
    icon: "🗣️",
  },
  {
    label: "Frontend",
    key: "frontend" as const,
    icon: "🎨",
  },
  {
    label: "Backend",
    key: "backend" as const,
    icon: "⚙️",
  },
  {
    label: "AI & NLP",
    key: "ai_nlp" as const,
    icon: "🧠",
  },
  {
    label: "Tools & Cloud",
    key: "tools" as const,
    icon: "🛠️",
  },
];

const buildWorkflow = [
  "01 · Understand the problem",
  "02 · Architect API & data",
  "03 · Integrate NLP / RAG",
  "04 · Polish the interface",
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="text-teal-700 dark:text-teal-400 text-xs font-mono font-semibold tracking-widest uppercase mb-3">
              02 / Toolkit
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
              Skills & Stack
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
            Bridging AI/NLP pipelines with modern web backends and responsive
            interfaces.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="p-6 rounded-2xl border border-slate-900/10 bg-white/90 shadow-sm hover:border-blue-700/35 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-blue-500/30 dark:hover:bg-white/[0.07] transition-all duration-300 group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{category.icon}</span>
                <p className="text-slate-900 dark:text-white font-semibold">
                  {category.label}
                </p>
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2">
                {portfolioData.skills[category.key].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs md:text-sm rounded-full border border-slate-900/10 bg-[#f8f7f3] text-slate-700 group-hover:border-blue-700/25 group-hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:group-hover:border-blue-500/25 dark:group-hover:text-white transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* How I Build Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-10 p-5 rounded-2xl border border-slate-900/10 bg-white/80 dark:border-white/10 dark:bg-white/[0.03] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400 shrink-0">
            How I Build
          </span>
          <div className="flex flex-wrap items-center gap-2.5 text-xs md:text-sm text-slate-700 dark:text-slate-300">
            {buildWorkflow.map((step, idx) => (
              <div key={step} className="inline-flex items-center gap-2.5">
                <span className="px-3 py-1.5 rounded-full border border-slate-900/10 bg-[#f8f7f3] dark:border-white/10 dark:bg-white/5 font-mono text-xs">
                  {step}
                </span>
                {idx < buildWorkflow.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-teal-600 dark:text-teal-400 hidden sm:inline"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
