"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const QUOTES = [
  "Ayubowan! Welcome 🙏",
  "Konnichiwa! こんにちは ✨",
  "Try 'Launch CLI' below >_",
  "NLP · RAG · Multilingual AI 🧠",
  "Built in Kandy, Sri Lanka 🇱🇰",
];

export default function PixelCharacter() {
  const containerRef = useRef<HTMLButtonElement>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [waving, setWaving] = useState(false);
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      const ox = Math.abs(dx) < 35 ? 0 : dx > 0 ? 1 : -1;
      const oy = Math.abs(dy) < 35 ? 0 : dy > 0 ? 1 : -1;

      setPupilOffset((prev) =>
        prev.x === ox && prev.y === oy ? prev : { x: ox, y: oy },
      );
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Natural friendly blink every ~3.8 seconds
  useEffect(() => {
    let timeoutId: number;
    const intervalId = window.setInterval(() => {
      setBlinking(true);
      timeoutId = window.setTimeout(() => setBlinking(false), 160);
    }, 3800);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  const handleInteract = () => {
    setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
    setShowBubble(true);
    setWaving(true);
    window.setTimeout(() => setWaving(false), 950);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Interactive speech bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            key={quoteIndex}
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="mb-2 px-3.5 py-1.5 rounded-full border border-cyan-400/35 bg-[#020817]/90 backdrop-blur-md text-xs text-cyan-300 shadow-lg shadow-cyan-500/10 whitespace-nowrap"
          >
            {QUOTES[quoteIndex]}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={containerRef}
        type="button"
        onClick={handleInteract}
        onMouseEnter={() => setShowBubble(true)}
        onMouseLeave={() => setShowBubble(false)}
        aria-label="Interactive friendly pixel robot — click to wave and cycle greetings"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        whileTap={{ scale: 0.94 }}
        className="relative w-32 h-32 md:w-44 md:h-44 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-full group"
      >
        <svg
          viewBox="0 0 32 32"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_20px_rgba(34,211,238,0.28)]"
          style={{ imageRendering: "pixelated" }}
        >
          {/* Antenna with glowing violet/cyan orb */}
          <rect x="15" y="2" width="2" height="2" fill="#22d3ee" />
          <rect x="14" y="0" width="4" height="2" fill="#a78bfa" />
          <rect x="15" y="0" width="2" height="1" fill="#e9d5ff" />

          {/* Side Ear Pods */}
          <rect x="6" y="9" width="2" height="4" fill="#06b6d4" />
          <rect x="7" y="10" width="1" height="2" fill="#a78bfa" />
          <rect x="24" y="9" width="2" height="4" fill="#06b6d4" />
          <rect x="24" y="10" width="1" height="2" fill="#a78bfa" />

          {/* Rounded Chibi Head Border */}
          <rect x="10" y="4" width="12" height="1" fill="#1e3a5f" />
          <rect x="9" y="5" width="14" height="1" fill="#1e3a5f" />
          <rect x="8" y="6" width="16" height="9" fill="#1e3a5f" />
          <rect x="9" y="15" width="14" height="1" fill="#1e3a5f" />
          <rect x="10" y="16" width="12" height="1" fill="#1e3a5f" />

          {/* Friendly Bright Blue Face */}
          <rect x="10" y="5" width="12" height="1" fill="#2563eb" />
          <rect x="9" y="6" width="14" height="9" fill="#2563eb" />
          <rect x="10" y="15" width="12" height="1" fill="#1d4ed8" />

          {/* Soft Forehead Highlight */}
          <rect x="11" y="6" width="5" height="1" fill="#60a5fa" opacity="0.55" />
          <rect x="10" y="7" width="2" height="1" fill="#93c5fd" opacity="0.4" />

          {/* Eyes: Happy ^ ^ when waving, blink line, or cursor-tracking */}
          {waving ? (
            <>
              <rect x="12" y="8" width="1" height="1" fill="#67e8f9" />
              <rect x="11" y="9" width="1" height="1" fill="#67e8f9" />
              <rect x="13" y="9" width="1" height="1" fill="#67e8f9" />

              <rect x="19" y="8" width="1" height="1" fill="#67e8f9" />
              <rect x="18" y="9" width="1" height="1" fill="#67e8f9" />
              <rect x="20" y="9" width="1" height="1" fill="#67e8f9" />
            </>
          ) : blinking ? (
            <>
              <rect x="11" y="10" width="3" height="1" fill="#67e8f9" />
              <rect x="18" y="10" width="3" height="1" fill="#67e8f9" />
            </>
          ) : (
            <>
              {/* Bright Cyan Friendly Eyes */}
              <rect x="11" y="8" width="3" height="3" fill="#22d3ee" />
              <rect x="18" y="8" width="3" height="3" fill="#22d3ee" />

              {/* Soft Eye Sparkle */}
              <rect x="11" y="8" width="1" height="1" fill="#ecfeff" opacity="0.9" />
              <rect x="18" y="8" width="1" height="1" fill="#ecfeff" opacity="0.9" />

              {/* Cursor-tracking Pupils */}
              <rect
                x={12 + pupilOffset.x}
                y={9 + pupilOffset.y}
                width="1"
                height="1"
                fill="#082f49"
              />
              <rect
                x={19 + pupilOffset.x}
                y={9 + pupilOffset.y}
                width="1"
                height="1"
                fill="#082f49"
              />
            </>
          )}

          {/* Rosy Pixel Blush Cheeks */}
          <rect x="10" y="12" width="2" height="1" fill="#f472b6" opacity="0.7" />
          <rect x="20" y="12" width="2" height="1" fill="#f472b6" opacity="0.7" />

          {/* Happy Pixel Smile (corners UP at y=13, curve DOWN at y=14) */}
          {waving ? (
            <>
              <rect x="13" y="13" width="6" height="1" fill="#a5f3fc" />
              <rect x="14" y="14" width="4" height="1" fill="#22d3ee" />
            </>
          ) : (
            <>
              <rect x="13" y="13" width="1" height="1" fill="#67e8f9" />
              <rect x="18" y="13" width="1" height="1" fill="#67e8f9" />
              <rect x="14" y="14" width="4" height="1" fill="#67e8f9" />
            </>
          )}

          {/* Neck */}
          <rect x="14" y="17" width="4" height="1" fill="#1e3a5f" />

          {/* Rounded Chibi Body */}
          <rect x="10" y="18" width="12" height="1" fill="#1e3a5f" />
          <rect x="9" y="19" width="14" height="7" fill="#1e3a5f" />
          <rect x="10" y="26" width="12" height="1" fill="#1e3a5f" />
          <rect x="10" y="19" width="12" height="7" fill="#2563eb" />

          {/* Chest Panel */}
          <rect x="12" y="20" width="8" height="5" fill="#1e3a5f" />
          <rect x="13" y="21" width="2" height="2" fill="#22d3ee" opacity="0.95" />
          <rect x="17" y="21" width="2" height="2" fill="#a78bfa" opacity="0.95" />
          <rect x="14" y="23" width="4" height="1" fill="#67e8f9" opacity="0.7" />

          {/* Left Arm */}
          <rect x="6" y="19" width="3" height="5" fill="#1e3a5f" />
          <rect x="7" y="20" width="1" height="3" fill="#2563eb" />
          <rect x="6" y="24" width="3" height="2" fill="#22d3ee" />

          {/* Right Arm (waves up cheerfully on click) */}
          <g
            style={{
              transform: waving ? "translateY(-4px)" : "translateY(0px)",
              transition: "transform 180ms ease-out",
            }}
          >
            <rect x="23" y="19" width="3" height="5" fill="#1e3a5f" />
            <rect x="24" y="20" width="1" height="3" fill="#2563eb" />
            <rect x="23" y="24" width="3" height="2" fill="#22d3ee" />
          </g>

          {/* Stubby Chibi Legs */}
          <rect x="11" y="27" width="4" height="3" fill="#1e3a5f" />
          <rect x="17" y="27" width="4" height="3" fill="#1e3a5f" />
          <rect x="12" y="27" width="2" height="2" fill="#2563eb" />
          <rect x="18" y="27" width="2" height="2" fill="#2563eb" />

          {/* Feet */}
          <rect x="10" y="30" width="5" height="1" fill="#22d3ee" />
          <rect x="17" y="30" width="5" height="1" fill="#22d3ee" />
        </svg>

        {/* Soft glow under character */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-4 bg-cyan-400/25 group-hover:bg-violet-400/35 rounded-full blur-md transition-colors" />
      </motion.button>
    </div>
  );
}
