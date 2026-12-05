"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-28 px-6 border-y border-slate-900/10 dark:border-white/10 bg-[#f1efe8]/40 dark:bg-white/[0.02]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-teal-700 dark:text-teal-400 text-xs font-mono font-semibold tracking-widest uppercase mb-3">
            03 / In Practice
          </p>
          <h2
            id="experience-heading"
            className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight"
          >
            Professional Experience
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm md:text-base max-w-2xl leading-relaxed">
            Applying AI and software engineering in a collaborative industry setting.
          </p>
        </motion.div>

        <div className="space-y-6">
          {portfolioData.experience.map((role, index) => (
            <motion.article
              key={role.company + role.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-slate-900/10 bg-white/95 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none p-7 md:p-9"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400 mb-3">
                    <BriefcaseBusiness className="w-4 h-4" aria-hidden="true" />
                    Industry Experience
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                    {role.role}
                  </h3>
                  <p className="text-blue-800 dark:text-blue-300 font-semibold mt-2">
                    {role.company}
                  </p>
                </div>
                <p className="self-start rounded-full px-3.5 py-2 text-xs font-mono font-medium border border-blue-700/20 bg-blue-50 text-blue-800 dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-300">
                  {role.period}
                </p>
              </div>

              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm md:text-base max-w-4xl mb-6">
                {role.summary}
              </p>

              <h4 className="text-sm uppercase tracking-widest font-semibold text-slate-800 dark:text-slate-200 mb-4">
                Key Contributions
              </h4>
              <ul className="grid md:grid-cols-2 gap-x-9 gap-y-4">
                {role.contributions.map((contribution) => (
                  <li key={contribution} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-teal-400 shrink-0" aria-hidden="true" />
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-5 border-t border-slate-900/10 dark:border-white/10">
                <p className="text-xs font-mono uppercase tracking-widest font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {role.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs rounded-full border border-blue-700/20 text-blue-800 bg-blue-50 dark:border-blue-500/20 dark:text-blue-400 dark:bg-blue-500/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
