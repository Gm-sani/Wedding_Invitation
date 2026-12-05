import { gsap } from "./gsapConfig";

// A full-screen themed curtain that wipes up before navigating and wipes away on the new page.
let el = null, covered = false, safety = 0;

export const registerVeil = (node) => { el = node; };

export function coverVeil(color) {
  if (!el) return Promise.resolve();
  covered = true;
  clearTimeout(safety);
  safety = setTimeout(uncoverVeil, 4500); // never leave the screen covered if navigation stalls
  el.style.background = color;
  gsap.set(el, { visibility: "visible" });
  return new Promise((resolve) =>
    gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "power3.inOut", onComplete: resolve })
  );
}

export function uncoverVeil() {
  if (!el || !covered) return;
  covered = false;
  clearTimeout(safety);
  gsap.to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.85, ease: "power3.inOut", delay: 0.15, onComplete: () => gsap.set(el, { visibility: "hidden" }) });
}
