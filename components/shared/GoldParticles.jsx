"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Slow drifting gold dust on one fixed canvas. Pauses when the tab is hidden; off for reduced motion. */
export default function GoldParticles({ color = "201,164,92", count }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const c = ref.current;
    const ctx = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const n = count ?? (window.innerWidth < 640 ? 30 : 54);
    let w = 0, h = 0, lastW = 0, lastH = 0, raf = 0, running = true;

    const resize = () => {
      lastW = window.innerWidth; lastH = window.innerHeight;
      w = c.width = Math.floor(lastW * dpr);
      h = c.height = Math.floor(lastH * dpr);
    };
    const spawn = (init) => ({
      x: Math.random() * w, y: init ? Math.random() * h : h + 10,
      r: (Math.random() * 1.5 + 0.5) * dpr, vy: (Math.random() * 0.3 + 0.1) * dpr,
      vx: (Math.random() - 0.5) * 0.12 * dpr, p: Math.random() * 6.28,
    });
    resize();
    const dots = Array.from({ length: n }, () => spawn(true));

    const loop = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.y -= d.vy;
        d.x += d.vx + Math.sin(t / 1800 + d.p) * 0.14 * dpr;
        if (d.y < -10) Object.assign(d, spawn(false));
        const a = 0.18 + 0.4 * Math.abs(Math.sin(t / 1100 + d.p));
        ctx.fillStyle = `rgba(${color},${a * 0.22})`;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 3, 0, 6.2832); ctx.fill();
        ctx.fillStyle = `rgba(${color},${a})`;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.2832); ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => {
      // ignore the small height changes caused by mobile browser toolbars
      if (window.innerWidth !== lastW || Math.abs(window.innerHeight - lastH) > 160) resize();
    };
    const onVisibility = () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (!running) { running = true; raf = requestAnimationFrame(loop); }
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce, color, count]);

  if (reduce) return null;
  return <canvas ref={ref} aria-hidden className="sh-particles" />;
}
