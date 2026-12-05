"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6 bg-[#f1efe8]/75 dark:bg-white/[0.02] border-y border-slate-900/10 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="text-teal-700 dark:text-teal-400 text-xs font-mono font-semibold tracking-widest uppercase mb-3">
              04 / Selected Work
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
              Projects
            </h2>
          </div>

          <a
            href={`${portfolioData.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-teal-700 dark:text-blue-400 dark:hover:text-cyan-300 transition-colors"
          >
            View all repositories
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.projects.map((project, index) => {
            const primaryUrl = project.live || project.github;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col p-6 rounded-2xl border border-slate-900/10 bg-white/95 shadow-sm hover:border-blue-700/40 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-blue-500/35 transition-all duration-300 group"
              >
                {/* Top — Title & Description */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-slate-900 dark:text-white font-semibold text-lg group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-200">
                      {project.title}
                    </h3>
                    {primaryUrl && (
                      <a
                        href={primaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title}`}
                        className="text-slate-400 hover:text-blue-700 dark:text-slate-500 dark:hover:text-blue-400 transition-colors shrink-0"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs rounded-full border border-blue-700/20 text-blue-800 bg-blue-50 dark:border-blue-500/20 dark:text-blue-400 dark:bg-blue-500/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-3 border-t border-slate-900/10 dark:border-white/5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors duration-200 inline-flex items-center gap-1.5"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-teal-700 hover:text-teal-900 dark:text-blue-400 dark:hover:text-cyan-300 transition-colors duration-200 inline-flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
