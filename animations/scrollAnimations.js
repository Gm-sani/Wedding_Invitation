import { gsap } from "./gsapConfig";

const firstEl = (t) => (typeof t === "string" ? document.querySelector(t) : t);

/** Fade + rise, played once when the trigger scrolls into view. */
export function revealUp(targets, { trigger, y = 32, stagger = 0.12, duration = 1, start = "top 85%" } = {}) {
  return gsap.from(targets, {
    y, opacity: 0, duration, stagger, ease: "power3.out", clearProps: "transform,opacity",
    scrollTrigger: { trigger: trigger ?? firstEl(targets), start, once: true },
  });
}

/** Card-style reveal: clip-path opens while the card rises. Played once. */
export function clipReveal(target, { trigger, start = "top 82%", duration = 1.4 } = {}) {
  return gsap.fromTo(
    target,
    { clipPath: "inset(10% 0% 10% 0%)", opacity: 0, y: 44 },
    {
      clipPath: "inset(0% 0% 0% 0%)", opacity: 1, y: 0, duration, ease: "power3.out", clearProps: "clipPath,transform,opacity",
      scrollTrigger: { trigger: trigger ?? firstEl(target), start, once: true },
    }
  );
}

/** Slow drift against the scroll direction (a subtle parallax). Scrubbed, never pinned. */
export function parallax(target, { y = 40, trigger, start = "top top", end = "bottom top" } = {}) {
  return gsap.to(target, { y, ease: "none", scrollTrigger: { trigger: trigger ?? firstEl(target), start, end, scrub: true } });
}

/** Headings are "inked in" left to right with a clip-path mask. Played once. */
export function maskRevealOnScroll(target, { trigger, start = "top 88%", duration = 1.2 } = {}) {
  return gsap.fromTo(
    target,
    { clipPath: "inset(-25% 100% -25% -5%)" },
    { clipPath: "inset(-25% -5% -25% -5%)", duration, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: { trigger: trigger ?? firstEl(target), start, once: true } }
  );
}

/** Ornament dividers open outward from the centre. Played once. */
export function openDivider(target, { trigger, start = "top 90%" } = {}) {
  return gsap.fromTo(
    target,
    { clipPath: "inset(0% 50% 0% 50%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power3.out", clearProps: "clipPath", scrollTrigger: { trigger: trigger ?? firstEl(target), start, once: true } }
  );
}

/** Soft fade for decorative pieces (corners, flowers). Opacity only, so CSS flips on them are untouched. */
export function fadeIn(targets, { trigger, start = "top 80%", stagger = 0.12, duration = 1.2 } = {}) {
  return gsap.from(targets, { opacity: 0, duration, stagger, ease: "power2.out", clearProps: "opacity", scrollTrigger: { trigger: trigger ?? firstEl(targets), start, once: true } });
}

/** Draws a panel's four gold edges one after another (needs the .sh-details__edge--t/r/b/l spans). */
export function drawEdges(panel, { start = "top 82%" } = {}) {
  const q = (s) => panel.querySelector(`.sh-details__edge--${s}`);
  return gsap
    .timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: { trigger: panel, start, once: true } })
    .from(q("t"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.7 })
    .from(q("r"), { scaleY: 0, transformOrigin: "50% 0%", duration: 0.6 }, "-=0.2")
    .from(q("b"), { scaleX: 0, transformOrigin: "100% 50%", duration: 0.7 }, "-=0.2")
    .from(q("l"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.6 }, "-=0.2");
}
