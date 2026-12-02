"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tone: "cobalt" | "mint" | "violet";
}

export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isDark = document.documentElement.classList.contains("dark");
    const mouse = { x: -1000, y: -1000 };

    const createNodes = (): Node[] => {
      const count = width < 768 ? 24 : 48;
      return Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        radius: Math.random() * 1.4 + 1.1,
        tone: i % 6 === 0 ? "violet" : i % 3 === 0 ? "mint" : "cobalt",
      }));
    };

    let nodes = createNodes();

    const updateSpotlight = (x: number, y: number) => {
      if (!spotlightRef.current) return;
      if (x < 0 || y < 0) {
        spotlightRef.current.style.background = "transparent";
        return;
      }
      spotlightRef.current.style.background = isDark
        ? `radial-gradient(560px circle at ${x}px ${y}px, rgba(59, 130, 246, 0.08), rgba(45, 212, 191, 0.04) 38%, transparent 68%)`
        : `radial-gradient(560px circle at ${x}px ${y}px, rgba(29, 78, 216, 0.06), rgba(13, 148, 136, 0.045) 38%, transparent 68%)`;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      updateSpotlight(e.clientX, e.clientY);
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      updateSpotlight(-1000, -1000);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 768 ? 115 : 145;
      const mouseDist = 175;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        // Connect node to nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.16 : 0.11);
            ctx.strokeStyle = isDark
              ? `rgba(59, 130, 246, ${alpha})`
              : `rgba(30, 58, 138, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Connect node to mouse cursor
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < mouseDist) {
          const alpha = (1 - mDist / mouseDist) * (isDark ? 0.35 : 0.25);
          ctx.strokeStyle = isDark
            ? `rgba(45, 212, 191, ${alpha})`
            : `rgba(13, 148, 136, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        // Draw node dot
        if (isDark) {
          ctx.fillStyle =
            a.tone === "violet"
              ? "rgba(167, 139, 250, 0.55)"
              : a.tone === "mint"
                ? "rgba(45, 212, 191, 0.55)"
                : "rgba(96, 165, 250, 0.5)";
        } else {
          ctx.fillStyle =
            a.tone === "violet"
              ? "rgba(124, 58, 237, 0.34)"
              : a.tone === "mint"
                ? "rgba(13, 148, 136, 0.38)"
                : "rgba(29, 78, 216, 0.34)";
        }
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      updateSpotlight(mouse.x, mouse.y);
      if (prefersReducedMotion) draw();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    handleResize();
    draw();

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      />
    </>
  );
}
