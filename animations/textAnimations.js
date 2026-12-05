import { gsap } from "./gsapConfig";

/**
 * Left-to-right clip-path "ink" reveal for headings and names.
 * Negative insets leave room for script-font overhangs. Returns the tween so it can sit in a timeline.
 */
export function maskReveal(targets, { duration = 1.2, stagger = 0.2, ease = "power3.inOut" } = {}) {
  return gsap.fromTo(
    targets,
    { clipPath: "inset(-25% 100% -25% -5%)" },
    { clipPath: "inset(-25% -5% -25% -5%)", duration, stagger, ease, clearProps: "clipPath" }
  );
}
