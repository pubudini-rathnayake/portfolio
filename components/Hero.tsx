"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, MapPin, Sparkles, Terminal } from "lucide-react";
import PixelCharacter from "@/components/PixelCharacter";
import { portfolioData } from "@/data/portfolio";

const SAMPLE_PIPELINE = [
  {
    code: "en",
    input: '"Feeling stressed before exams"',
    output: "Sentiment: Anxious · Coping plan ready",
  },
  {
    code: "si",
    input: '"අද මට ටිකක් මහන්සියි"',
    output: "හැඟීම් විශ්ලේෂණය · සිංහල සහාය",
  },
  {
    code: "ja",
    input: '"多言語NLPの研究論文を検索"',
    output: "RAG検索完了 · 3件の論文を要約",
  },
] as const;

export default function Hero() {
  const [langIndex, setLangIndex] = useState(0);
  const current = portfolioData.multilingualIntros[langIndex];
  const sample = SAMPLE_PIPELINE[langIndex];

  const handleOpenCLI = () => {
    window.dispatchEvent(new CustomEvent("open-portfolio-cli"));
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20 px-6">
      {/* Subtle ambient glow (more pronounced in dark mode, airy mint/cobalt wash in light mode) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-teal-400/15 dark:bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/6 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/12 rounded-full blur-3xl" />
        <div className="hidden dark:block absolute top-1/3 right-1/3 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column — Editorial Copy & Multilingual Controls */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Availability + Multilingual Switcher Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <div className="px-3.5 py-1.5 rounded-full border border-teal-700/25 bg-teal-500/10 text-teal-800 dark:border-teal-400/30 dark:bg-teal-500/10 dark:text-teal-300 text-xs font-medium inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-600 dark:bg-teal-400 animate-pulse" />
              {portfolioData.availability}
            </div>

            {/* Language Toggle */}
            <div
              role="group"
              aria-label="Switch introduction language"
              className="inline-flex items-center p-1 rounded-full border border-slate-900/15 bg-white/80 dark:border-white/10 dark:bg-white/5 backdrop-blur-sm"
            >
              {portfolioData.multilingualIntros.map((lang, idx) => {
                const active = idx === langIndex;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLangIndex(idx)}
                    aria-pressed={active}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                      active
                        ? "bg-slate-900 text-white dark:bg-blue-600 shadow-sm"
                        : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Multilingual Greeting */}
          <div className="h-7 mb-2 flex items-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.code}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="text-sm md:text-base font-semibold text-teal-700 dark:text-teal-300 tracking-wide"
              >
                {current.greeting}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Name Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-5xl sm:text-6xl xl:text-7xl font-bold text-slate-900 dark:text-white mb-5 tracking-tight leading-[1.06] glow-blue"
          >
            {portfolioData.name.split(" ")[0]}{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-800 via-teal-700 to-violet-700 dark:from-blue-400 dark:via-teal-300 dark:to-violet-400">
                {portfolioData.name.split(" ")[1]}
              </span>
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-1 h-3 bg-teal-300/60 dark:bg-teal-400/15 -z-0 rounded-sm"
              />
            </span>
          </motion.h1>

          {/* Animated Role, Subtitle, Tagline */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.code}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="flex flex-col items-start"
            >
              <h2 className="text-xl md:text-2xl text-slate-800 dark:text-slate-200 mb-2 font-medium">
                {current.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base mb-5 max-w-xl">
                {current.subtitle}
              </p>
              <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg mb-9 max-w-xl leading-relaxed">
                {current.tagline}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="px-7 py-3 bg-slate-900 hover:bg-blue-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500 rounded-full font-medium text-sm md:text-base transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-blue-900/20 dark:hover:shadow-blue-500/25 inline-flex items-center gap-2"
            >
              View My Work
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="px-7 py-3 border border-slate-900/20 hover:border-slate-900/50 text-slate-800 hover:bg-white/70 dark:border-white/20 dark:hover:border-white/40 dark:text-white dark:hover:bg-white/5 rounded-full font-medium text-sm md:text-base transition-all duration-200"
            >
              Get In Touch
            </a>

            <button
              type="button"
              onClick={handleOpenCLI}
              className="px-5 py-3 border border-teal-700/30 bg-teal-500/10 hover:bg-teal-500/20 text-teal-900 dark:border-cyan-500/30 dark:bg-cyan-500/5 dark:hover:bg-cyan-500/15 dark:text-cyan-300 rounded-full font-mono text-xs md:text-sm transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              Launch CLI
            </button>
          </motion.div>

          {/* Editorial Footnote Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10 pt-6 border-t border-slate-900/10 dark:border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              Kandy, Sri Lanka
            </span>
            <span className="hidden sm:inline text-slate-400 dark:text-slate-600">
              •
            </span>
            <span>{portfolioData.education.institution}</span>
          </motion.div>
        </div>

        {/* Right Column — Bespoke Dark-Contrast AI Studio Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-3xl border border-slate-900/15 dark:border-white/15 bg-[#0f172a] dark:bg-white/[0.04] text-slate-100 p-6 shadow-2xl shadow-slate-900/15 dark:shadow-blue-500/10 overflow-hidden backdrop-blur-md">
            {/* Subtle orbital grid inside showcase card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(45,212,191,0.12)_1px,transparent_1px)] [background-size:18px_18px] opacity-60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-teal-500/15 blur-2xl"
            />

            {/* Top Studio Header */}
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400 pb-4 border-b border-white/10">
              <span className="inline-flex items-center gap-2 text-teal-300">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                studio://pixel-to-model
              </span>
              <span>01 / AI LAB</span>
            </div>

            {/* Interactive Chibi Mascot Stage */}
            <div className="relative z-10 py-6 flex flex-col items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-52 h-52 rounded-full border border-teal-400/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-72 h-72 rounded-full border border-blue-400/10"
              />
              <PixelCharacter />
            </div>

            {/* Live Multilingual Pipeline Strip synced with Hero toggle */}
            <div className="relative z-10 space-y-2.5 mt-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                  <span>01 · Multilingual Input ({current.label})</span>
                  <span className="text-teal-300">Live</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={sample.code}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="text-xs font-mono text-white truncate"
                  >
                    {sample.input}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 px-3 py-2">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-blue-300 mb-0.5">
                    02 · AI Engine
                  </p>
                  <p className="text-xs text-slate-200 font-medium">
                    Gemini · LangChain
                  </p>
                </div>

                <div className="rounded-xl border border-teal-400/25 bg-teal-500/10 px-3 py-2">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-teal-300 mb-0.5 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    03 · Output
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={sample.code}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="text-xs text-teal-100 font-medium truncate"
                    >
                      {sample.output}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Bottom Hint */}
            <div className="relative z-10 mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Click mascot to wave</span>
              <span className="text-slate-300">Eyes track cursor</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
