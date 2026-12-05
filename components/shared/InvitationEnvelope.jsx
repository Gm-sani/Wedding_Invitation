"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap, prefersReducedMotion } from "@/animations/gsapConfig";
import { useIsoLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { wedding } from "@/config/wedding";
import { themes } from "@/config/theme";
import SafeBoundary from "@/components/three/SafeBoundary";
import GoldParticles from "./GoldParticles";
import "./envelope.css";

// The 3D scene (three.js) is a separate chunk: it is only downloaded on devices that can run WebGL.
const Envelope3D = dynamic(() => import("@/components/three/Envelope3D"), { ssr: false, loading: () => null });

function canUseWebGL() {
  const nav = navigator;
  const lowEnd = (nav.deviceMemory && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) || nav.connection?.saveData;
  if (lowEnd) return false; // the CSS envelope looks the same and costs almost nothing
  try {
    const c = document.createElement("canvas");
    return Boolean(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch { return false; }
}

/**
 * Tap-to-open envelope used by both invitations (CSS 3D + GSAP; Phase 6 swaps the body for Three.js).
 * Starts as the CSS envelope (instant, works everywhere). On WebGL-capable devices the Three.js envelope is
 * loaded lazily and takes over; it reads the same GSAP timeline, so both look identical in motion.
 * Sequence: seal cracks, flap opens, card rises, then either a fade (default) or velvet curtains parting.
 * onReveal fires while the stage is still leaving so the page entrance overlaps; onDone removes the stage.
 */
export default function InvitationEnvelope({ event, introLine, particleColor, curtains = false, onOpen, onReveal, onDone }) {
  const root = useRef(null);
  const floatTween = useRef(null);
  const busy = useRef(false);
  const openCtx = useRef(null);
  const anchor = useRef(null);
  const [a, b] = wedding.couple.initials;
  const [want3d, setWant3d] = useState(false); // WebGL available and motion allowed
  const [ready3d, setReady3d] = useState(false); // 3D textures drawn and first frame rendered
  const couple = useRef({ names: `${wedding.bride.first} & ${wedding.groom.first}`, initials: wedding.couple.initials }).current;

  useEffect(() => { if (!prefersReducedMotion() && canUseWebGL()) setWant3d(true); }, []);
  const onReady = useCallback(() => setReady3d(true), []);
  const onFail = useCallback(() => { setWant3d(false); setReady3d(false); }, []);

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      floatTween.current = gsap.to(".ev-float", { y: -8, duration: 2.4, ease: "sine.inOut", repeat: -1, yoyo: true });
    }, root);
    return () => ctx.revert();
  }, []);

  // stop a running open sequence if the visitor leaves mid-animation
  useEffect(() => () => openCtx.current?.revert(), []);

  const open = () => {
    if (busy.current) return;
    busy.current = true;
    onOpen?.(); // the tap is the user gesture that lets music start
    if (prefersReducedMotion()) { onReveal(); onDone(); return; }
    floatTween.current?.kill();
    openCtx.current = gsap.context(() => {
      const tl = gsap
        .timeline({ onComplete: () => onDone() })
        .to(".ev-float", { y: 0, duration: 0.3, ease: "power2.out" })
        .to(".ev-seal", { scale: 0.9, duration: 0.15 }, 0)
        .to(".ev-seal", { scale: 1.5, rotate: 25, opacity: 0, duration: 0.5, ease: "back.in(2)" })
        .to(".ev-hint, .ev-intro", { opacity: 0, duration: 0.4 }, "<")
        .fromTo(".ev-burst", { scale: 0, opacity: 0.9 }, { scale: 3.4, opacity: 0, duration: 1.1, ease: "power2.out" }, "<0.1")
        .to(".ev-flap", { rotateX: -180, duration: 0.95, ease: "power2.inOut" }, "<0.05")
        .set(".ev-flap", { zIndex: 1 }, "<0.45")
        .to(".ev-card", { yPercent: -62, duration: 1.1, ease: "power3.out" }, "<0.3");
      if (curtains) {
        tl.to(".ev-env", { scale: 1.45, opacity: 0, duration: 0.8, ease: "power2.in" }, "+=0.2")
          .call(onReveal, null, "-=0.1")
          .to(".ev-curtain--l", { xPercent: -100, duration: 1.4, ease: "power3.inOut" }, "<")
          .to(".ev-curtain--r", { xPercent: 100, duration: 1.4, ease: "power3.inOut" }, "<");
      } else {
        tl.to(".ev-env", { scale: 1.3, duration: 1.1, ease: "power2.inOut" }, "+=0.15")
          .call(onReveal, null, "-=0.35")
          .to(".ev-stage", { opacity: 0, duration: 0.9, ease: "power2.inOut" }, "<0.2");
      }
    }, root);
  };

  return (
    <div ref={root} className={`ev-stage${curtains ? " ev-stage--curtains" : ""}${ready3d ? " ev-stage--3d" : ""}`}>
      {curtains && (<><div className="ev-curtain ev-curtain--l" /><div className="ev-curtain ev-curtain--r" /></>)}
      <GoldParticles color={particleColor} />
      <div className="ev-burst" aria-hidden />
      <div className="ev-intro">
        <p className="ev-intro__ar" lang="ur" dir="rtl">{event.arabic}</p>
        <p className="ev-intro__line">{introLine}</p>
      </div>
      <div className="ev-float" ref={anchor}>
        <button type="button" className="ev-env" onClick={open} aria-label={`Open the ${event.title} invitation`}>
          <span className="ev-env__back" />
          <span className="ev-card">
            <span className="ev-card__ar" lang="ur" dir="rtl">{event.arabic}</span>
            <span className="ev-card__names">{wedding.bride.first} &amp; {wedding.groom.first}</span>
          </span>
          <span className="ev-env__front" />
          <svg className="ev-env__lines" viewBox="0 0 145 100" preserveAspectRatio="none" aria-hidden>
            <g fill="none" stroke="#C9A45C" strokeOpacity=".7">
              <polyline points="0,100 72.5,54 145,100" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <polyline points="0,0 72.5,54 145,0" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
          <span className="ev-flap">
            <span className="ev-flap__face ev-flap__face--front">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                <polyline points="0,0 50,100 100,0" fill="none" stroke="#C9A45C" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>
            <span className="ev-flap__face ev-flap__face--back" />
          </span>
          <span className="ev-seal" aria-hidden><span>{a}&amp;{b}</span></span>
        </button>
      </div>
      <p className="ev-hint">Tap the seal to open</p>
      {want3d && (
        <SafeBoundary onError={onFail}>
          <Envelope3D rootRef={root} anchorRef={anchor} theme={themes[event.theme]} event={event} couple={couple} onReady={onReady} onFail={onFail} />
        </SafeBoundary>
      )}
    </div>
  );
}
