"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  GraduationCap,
  Languages,
  MapPin,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

function useColomboTime() {
  const [time, setTime] = useState<string>("--:--:--");
  const [isDaytime, setIsDaytime] = useState<boolean>(true);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Colombo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);

      const hour = Number(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Colombo",
          hour: "2-digit",
          hour12: false,
        }).format(now),
      );

      setTime(formatted);
      setIsDaytime(hour >= 6 && hour < 18);
    };

    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return { time, isDaytime };
}

export default function About() {
  const { time, isDaytime } = useColomboTime();

  return (
    <section
      id="about"
      className="py-28 px-6 bg-[#f1efe8]/75 dark:bg-white/[0.02] border-y border-slate-900/10 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-teal-700 dark:text-teal-400 text-xs font-mono font-semibold tracking-widest uppercase mb-3">
            01 / Who I Am
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
            About Me
          </h2>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-16">
          {/* Card 1 — Main Bio (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="md:col-span-4 p-7 rounded-2xl border border-slate-900/10 bg-white/90 shadow-sm hover:border-blue-700/30 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-blue-500/30 backdrop-blur-sm transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-700/25 bg-violet-500/10 text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300 text-xs font-medium mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                AI Undergraduate · Full-Stack Builder
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed mb-6">
                {portfolioData.about}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 border border-blue-700/40 bg-blue-50/70 text-blue-800 hover:bg-blue-700 hover:text-white dark:border-blue-500/50 dark:bg-transparent dark:text-blue-400 dark:hover:bg-blue-500/10 rounded-full text-sm font-medium transition-all duration-200"
              >
                GitHub
              </a>
              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 border border-slate-900/15 text-slate-700 hover:border-slate-900/40 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white rounded-full text-sm font-medium transition-all duration-200"
              >
                LinkedIn
              </a>
              <a
                href={portfolioData.researchgate}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 border border-violet-700/30 text-violet-800 hover:bg-violet-500/10 dark:border-violet-500/30 dark:text-violet-300 dark:hover:bg-violet-500/10 rounded-full text-sm font-medium transition-all duration-200"
              >
                ResearchGate
              </a>
            </div>
          </motion.div>

          {/* Card 2 — Live Kandy Time & Location (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-2 p-7 rounded-2xl border border-slate-900/10 bg-gradient-to-br from-blue-50/90 via-white to-teal-50/90 shadow-sm hover:border-teal-700/35 dark:border-white/10 dark:from-blue-500/10 dark:via-white/[0.04] dark:to-violet-500/10 dark:shadow-none dark:hover:border-cyan-400/35 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-teal-700 dark:text-cyan-400 font-medium">
                <Clock className="w-3.5 h-3.5" />
                Local Time
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full border border-slate-900/10 bg-white/80 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                {isDaytime ? "☀️ Day" : "🌙 Night"}
              </span>
            </div>

            <div className="my-6">
              <p className="font-mono text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-wider">
                {time}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono">
                UTC +05:30 · Asia/Colombo
              </p>
            </div>

            <div className="pt-4 border-t border-slate-900/10 dark:border-white/10 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-slate-900 dark:text-white font-medium">
                  Kandy, {portfolioData.location}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Open to remote roles worldwide
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 3 — SLIIT AI Track (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="md:col-span-3 p-7 rounded-2xl border border-slate-900/10 bg-white/90 shadow-sm hover:border-blue-700/30 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-blue-700 dark:text-blue-400 font-medium">
                  <GraduationCap className="w-4 h-4" />
                  Academic Track
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full border border-blue-700/25 bg-blue-50 text-blue-800 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300 font-medium">
                  {portfolioData.education.status}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {portfolioData.education.degree}
              </h3>
              <p className="text-sm text-teal-700 dark:text-cyan-300/90 font-medium mt-1">
                {portfolioData.education.specialization}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                {portfolioData.education.institution}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-900/10 dark:border-white/10">
              {[
                "NLP & LLMs",
                "RAG Pipelines",
                "Full-Stack Web",
                "Multilingual AI",
              ].map((area) => (
                <span
                  key={area}
                  className="text-xs px-2.5 py-1 rounded-full border border-slate-900/10 bg-[#f8f7f3] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 4 — Spoken Languages Visual Proficiency (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="md:col-span-3 p-7 rounded-2xl border border-slate-900/10 bg-white/90 shadow-sm hover:border-violet-700/30 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-violet-500/30 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-5">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-violet-700 dark:text-violet-400 font-medium">
                <Languages className="w-4 h-4" />
                Multilingual Edge
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                3 Languages
              </span>
            </div>

            <div className="space-y-4">
              {portfolioData.languages.map((lang, idx) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-slate-900 dark:text-white font-medium">
                      {lang.name}{" "}
                      {lang.nativeName !== lang.name && (
                        <span className="text-slate-500 dark:text-slate-400 font-normal text-xs">
                          ({lang.nativeName})
                        </span>
                      )}
                    </span>
                    <span className="text-xs font-medium text-teal-700 dark:text-cyan-300">
                      {lang.level}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-900/10 dark:bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.15 + idx * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-700 via-teal-600 to-violet-600 dark:from-blue-500 dark:via-cyan-400 dark:to-violet-400"
                    />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {lang.cert}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Journey & Milestones Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-violet-700 dark:text-violet-400 text-xs font-mono font-semibold tracking-widest uppercase mb-2">
                Milestones
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                Journey So Far
              </h3>
            </div>
          </div>

          <div className="relative pl-6 md:pl-8 border-l border-blue-700/25 dark:border-blue-500/25 space-y-5">
            {portfolioData.milestones.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative p-5 rounded-2xl border border-slate-900/10 bg-white/85 shadow-sm hover:border-blue-700/30 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-blue-500/30 transition-all duration-300"
              >
                {/* Timeline node dot */}
                <span className="absolute -left-[31px] md:-left-[39px] top-6 w-3 h-3 rounded-full bg-[#f8f7f3] dark:bg-[#060914] border-2 border-teal-600 dark:border-cyan-400 shadow-[0_0_10px_rgba(13,148,136,0.45)]" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-medium text-teal-700 dark:text-cyan-400">
                    {item.period}
                  </span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${
                      item.tag === "Education"
                        ? "border-blue-700/25 bg-blue-50 text-blue-800 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300"
                        : item.tag === "Engineering"
                          ? "border-teal-700/25 bg-teal-50 text-teal-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300"
                          : "border-violet-700/25 bg-violet-50 text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>

                <h4 className="text-slate-900 dark:text-white font-semibold text-base md:text-lg">
                  {item.title}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 mb-2">
                  {item.org}
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
