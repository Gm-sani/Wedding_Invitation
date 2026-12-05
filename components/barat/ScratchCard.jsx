"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/animations/gsapConfig";

const COLS = 16, ROWS = 20, BRUSH = 26, DONE_AT = 0.45;

/**
 * Optional "scratch to reveal the date" moment.
 * Rebuilt for phones: progress is tracked on a coarse grid (no pixel read-backs), the canvas keeps
 * vertical scrolling working (touch-action: pan-y), it redraws on resize, and a Tap-to-reveal button
 * is always available. The date is also shown elsewhere on the page.
 */
export default function ScratchCard({ event }) {
  const [done, setDone] = useState(false);
  const doneRef = useRef(false);
  const box = useRef(null);
  const canvas = useRef(null);
  const cells = useRef(new Uint8Array(COLS * ROWS));
  const cleared = useRef(0);
  const last = useRef(null);
  const [dayNum, ...rest] = event.dateLabel.split(" ");

  const paintCover = useCallback(() => {
    const c = canvas.current;
    if (!c || !c.offsetWidth) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = c.offsetWidth, h = c.offsetHeight;
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    const ctx = c.getContext("2d");
    ctx.scale(dpr, dpr);
    cells.current.fill(0);
    cleared.current = 0;

    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#8F6B25"); g.addColorStop(0.35, "#E8D6AD"); g.addColorStop(0.6, "#C9A45C"); g.addColorStop(1, "#7A5A1E");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(61,7,24,.22)"; ctx.lineWidth = 1;
    for (let x = -h; x < w + h; x += 22) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + h, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    const family = getComputedStyle(c).fontFamily;
    ctx.fillStyle = "#3D0718"; ctx.textAlign = "center";
    ctx.font = `italic 600 ${Math.max(22, w * 0.1)}px ${family}`;
    ctx.fillText("Save the Date", w / 2, h * 0.46);
    ctx.font = `italic 500 ${Math.max(16, w * 0.058)}px ${family}`;
    ctx.fillText("scratch side to side", w / 2, h * 0.46 + w * 0.1);
  }, []);

  useEffect(() => {
    const c = canvas.current;
    paintCover();
    let width = c.offsetWidth;
    const ro = new ResizeObserver(() => {
      if (!doneRef.current && cleared.current === 0 && c.offsetWidth !== width) { width = c.offsetWidth; paintCover(); }
    });
    ro.observe(c);
    document.fonts?.ready.then(() => { if (!doneRef.current && cleared.current === 0) paintCover(); });
    return () => { ro.disconnect(); gsap.killTweensOf(c); };
  }, [paintCover]);

  const reveal = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    const c = canvas.current, host = box.current;
    if (prefersReducedMotion()) { c.style.display = "none"; return; }
    gsap.to(c, { opacity: 0, duration: 0.9, onComplete: () => { c.style.display = "none"; } });
    gsap.from(host.querySelectorAll(".br-scratch__date > *"), { y: 18, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.2 });
    for (let i = 0; i < 18; i++) {
      const s = document.createElement("i");
      s.className = "br-spark";
      host.querySelector(".br-scratch__in").appendChild(s);
      const ang = Math.random() * 6.283, dist = 60 + Math.random() * 90;
      gsap.fromTo(s, { x: 0, y: 0, scale: 0.4, opacity: 1 }, { x: Math.cos(ang) * dist, y: Math.sin(ang) * dist, scale: 0, opacity: 0, duration: 1 + Math.random() * 0.6, ease: "power2.out", onComplete: () => s.remove() });
    }
  };

  const mark = (x, y) => {
    const c = canvas.current, w = c.offsetWidth, h = c.offsetHeight;
    const cw = w / COLS, ch = h / ROWS;
    for (let r = Math.max(0, Math.floor((y - BRUSH) / ch)); r <= Math.min(ROWS - 1, Math.floor((y + BRUSH) / ch)); r++) {
      for (let q = Math.max(0, Math.floor((x - BRUSH) / cw)); q <= Math.min(COLS - 1, Math.floor((x + BRUSH) / cw)); q++) {
        const i = r * COLS + q;
        if (!cells.current[i] && Math.hypot((q + 0.5) * cw - x, (r + 0.5) * ch - y) < BRUSH * 1.05) { cells.current[i] = 1; cleared.current++; }
      }
    }
  };

  const scratch = (e) => {
    const c = canvas.current;
    const rect = c.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const ctx = c.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    const from = last.current ?? { x, y };
    const steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (BRUSH / 2)));
    for (let s = 1; s <= steps; s++) {
      const px = from.x + ((x - from.x) * s) / steps, py = from.y + ((y - from.y) * s) / steps;
      ctx.beginPath(); ctx.arc(px, py, BRUSH, 0, 6.2832); ctx.fill();
      mark(px, py);
    }
    last.current = { x, y };
    if (cleared.current / (COLS * ROWS) > DONE_AT) reveal();
  };

  const down = (e) => { if (doneRef.current) return; e.currentTarget.setPointerCapture?.(e.pointerId); last.current = null; scratch(e); };
  // also start when a pressed mouse slides in from outside the arch; touch always begins with its own pointerdown
  const move = (e) => { if (!doneRef.current && (last.current || e.buttons === 1)) scratch(e); };
  const up = () => { last.current = null; };

  return (
    <div ref={box} className="br-scratch">
      <div className="br-scratch__arch">
        <div className="br-scratch__in">
          <div className="br-scratch__date">
            <p className="br-scratch__day">{event.day}</p>
            <p className="br-scratch__num">{dayNum}</p>
            <p className="br-scratch__month">{rest.join(" ")}</p>
            <p className="br-scratch__time">{event.timeLabel}</p>
          </div>
          <canvas ref={canvas} aria-hidden onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
        </div>
      </div>
      {!done && <button type="button" className="sh-btn sh-btn--ghost br-scratch__tap" onClick={reveal}>Tap to reveal</button>}
    </div>
  );
}
