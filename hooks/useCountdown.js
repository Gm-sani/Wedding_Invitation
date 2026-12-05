"use client";
import { useEffect, useState } from "react";

/** Returns null until mounted (or when no valid date), then { d, h, m, s, done } updated every second. */
export function useCountdown(iso) {
  const [t, setT] = useState(null);
  useEffect(() => {
    const target = iso ? new Date(iso).getTime() : NaN;
    if (Number.isNaN(target)) { setT(null); return; }
    const tick = () => {
      const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      setT({ d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60, done: s === 0 });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [iso]);
  return t;
}
