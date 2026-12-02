"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { BookOpen, Check, Copy, Mail, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setError("Please write a short message (at least 10 characters).");
      return;
    }

    setError("");
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    );
    window.location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 px-6">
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
            04 / Get In Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
            Contact
          </h2>
        </motion.div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-14 items-start">
          {/* Left — Text & Direct Links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mb-8">
              I&apos;m currently open to new opportunities — whether it&apos;s a
              full-time role, internship, freelance project, or an interesting
              conversation about NLP and multilingual AI. My inbox is always
              open!
            </p>

            {/* Contact Links */}
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-slate-900/10 bg-white/90 shadow-sm hover:border-blue-700/35 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-blue-500/30 dark:hover:bg-white/[0.08] transition-all duration-300 group">
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="flex items-center gap-4 min-w-0 flex-1"
                >
                  <div className="w-10 h-10 shrink-0 rounded-full bg-blue-50 border border-blue-700/20 text-blue-700 dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-slate-900 dark:text-white text-sm font-medium">
                      Email
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm truncate">
                      {portfolioData.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-900/15 bg-[#f8f7f3] text-xs text-slate-700 hover:border-blue-700/40 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-600 dark:text-cyan-400" />
                      <span className="text-teal-700 dark:text-cyan-400 font-medium">
                        Copied
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={portfolioData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-900/10 bg-white/90 shadow-sm hover:border-blue-700/35 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-blue-500/30 dark:hover:bg-white/[0.08] transition-all duration-300 group"
              >
                <div className="w-10 h-10 shrink-0 rounded-full bg-blue-50 border border-blue-700/20 text-blue-700 dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <GitHubIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-900 dark:text-white text-sm font-medium">
                    GitHub
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    github.com/pubudini-rathnayake
                  </p>
                </div>
              </a>

              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-900/10 bg-white/90 shadow-sm hover:border-blue-700/35 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-blue-500/30 dark:hover:bg-white/[0.08] transition-all duration-300 group"
              >
                <div className="w-10 h-10 shrink-0 rounded-full bg-blue-50 border border-blue-700/20 text-blue-700 dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <LinkedInIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-900 dark:text-white text-sm font-medium">
                    LinkedIn
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    linkedin.com/in/pubudini-rathnayake-388b062b7
                  </p>
                </div>
              </a>

              <a
                href={portfolioData.researchgate}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-900/10 bg-white/90 shadow-sm hover:border-violet-700/35 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-violet-500/30 dark:hover:bg-white/[0.08] transition-all duration-300 group"
              >
                <div className="w-10 h-10 shrink-0 rounded-full bg-violet-50 border border-violet-700/20 text-violet-700 dark:bg-violet-500/10 dark:border-violet-500/20 dark:text-violet-400 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-900 dark:text-white text-sm font-medium">
                    ResearchGate
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    researchgate.net/profile/Pubudini-Rathnayake
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right — Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 rounded-2xl border border-slate-900/10 bg-white/95 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none"
          >
            <h3 className="text-slate-900 dark:text-white font-semibold text-lg mb-6">
              Send a Message
            </h3>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-4"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="text-slate-700 dark:text-slate-300 text-sm mb-2 block font-medium"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#f8f7f3] border border-slate-900/15 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700 dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500/60 transition-colors duration-200"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="text-slate-700 dark:text-slate-300 text-sm mb-2 block font-medium"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#f8f7f3] border border-slate-900/15 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700 dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500/60 transition-colors duration-200"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="text-slate-700 dark:text-slate-300 text-sm mb-2 block font-medium"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Your message..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#f8f7f3] border border-slate-900/15 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700 dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500/60 transition-colors duration-200 resize-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm text-red-600 dark:text-red-400"
                >
                  {error}
                </p>
              )}

              {submitted && !error && (
                <p
                  role="status"
                  className="text-sm text-teal-800 bg-teal-50 border border-teal-700/20 dark:text-cyan-300 dark:bg-cyan-500/10 dark:border-cyan-500/20 rounded-xl px-4 py-2.5"
                >
                  Draft prepared in your email app! If it didn&apos;t open,
                  use the Copy button next to my email address.
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-blue-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500 rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-blue-900/20 dark:hover:shadow-blue-500/25 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-24 pt-8 border-t border-slate-900/10 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            © 2026 {portfolioData.name}. Built with Next.js & Tailwind CSS.
          </p>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Designed & developed with 🤍
          </p>
        </motion.div>
      </div>
    </section>
  );
}
