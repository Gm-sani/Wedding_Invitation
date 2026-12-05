"use client";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/animations/gsapConfig";

/** Thin bar at the top that fills as the page scrolls. Native scrolling is never touched. */
export default function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    });
    return () => ctx.revert();
  }, []);
  return <div ref={bar} className="sh-progress" aria-hidden />;
}
