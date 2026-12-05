"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/animations/gsapConfig";
import { clipReveal, drawEdges, fadeIn, maskRevealOnScroll, openDivider, parallax, revealUp } from "@/animations/scrollAnimations";
import { themeStyle, themes } from "@/config/theme";
import { mehndi } from "@/config/mehndi";
import { barat } from "@/config/barat";
import GoldParticles from "@/components/shared/GoldParticles";
import ScrollProgress from "@/components/shared/ScrollProgress";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import Countdown from "@/components/shared/Countdown";
import MusicController from "@/components/shared/MusicController";
import EventDetails from "@/components/shared/EventDetails";
import { OrnamentDivider } from "@/components/shared/DecorativeElements";
import MehndiEnvelope from "./MehndiEnvelope";
import MehndiHero from "./MehndiHero";
import MehndiCard from "./MehndiCard";
import MehndiClosing from "./MehndiClosing";
import "./mehndi.css";

const NAV = [{ href: "/", label: "Home" }, { href: barat.route, label: "Barat" }];

export default function MehndiPage({ musicSrc = null }) {
  const root = useRef(null);
  const music = useRef(null);
  const main = useRef(null);
  const [revealed, setRevealed] = useState(false); // page is visible / interactive
  const [gone, setGone] = useState(false); // envelope stage removed

  // keep keyboard and screen-reader focus on the envelope until it opens (React 18 ignores an inert prop)
  useEffect(() => { main.current?.toggleAttribute("inert", !revealed); }, [revealed]);

  // no scrolling while the envelope is closed (always restored on leave)
  useEffect(() => {
    document.body.style.overflow = revealed ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [revealed]);

  // scroll reveals: each plays once, nothing is pinned, scrolling stays native
  useEffect(() => {
    if (!revealed || prefersReducedMotion()) return;
    const el = root.current;
    const has = (s) => el.querySelector(s);
    const ctx = gsap.context(() => {
      parallax(".sh-garlands", { y: -70, trigger: ".me-hero" });
      parallax(".me-hero__inner", { y: 50, trigger: ".me-hero" });
      if (has(".ic")) { clipReveal(".ic"); fadeIn(".ic__corner", { trigger: ".ic", start: "top 70%" }); }
      el.querySelectorAll(".me-h2").forEach((h) => maskRevealOnScroll(h, { trigger: h }));
      el.querySelectorAll(".me-section > .sh-orn").forEach((o) => openDivider(o, { trigger: o }));
      const panel = has(".sh-details");
      if (panel) { revealUp(panel, { trigger: panel, y: 40 }); drawEdges(panel); }
      if (has(".sh-count__box")) revealUp(".sh-count__box", { trigger: ".sh-count", stagger: 0.12, y: 24 });
      if (has(".me-closing")) revealUp(".me-closing > :not(.sh-orn)", { trigger: ".me-closing", stagger: 0.18 });
    }, el);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [revealed]);

  return (
    <div ref={root} className="me-page" style={themeStyle("mehndi")}>
      {!gone && <MehndiEnvelope onOpen={() => music.current?.start()} onReveal={() => setRevealed(true)} onDone={() => setGone(true)} />}

      <MusicController ref={music} src={musicSrc} visible={revealed} />

      <div ref={main} className="me-main">
        {revealed && (
          <>
            <GoldParticles color={themes.mehndi.particle} />
            <ScrollProgress />
            <Header links={NAV.slice(1)} />
          </>
        )}
        <main>
          <MehndiHero revealed={revealed} />

          <section id="invitation" className="me-section me-card-section" aria-label="Invitation card">
            <MehndiCard />
          </section>

          <section className="me-section me-details" aria-labelledby="me-details-h">
            <h2 id="me-details-h" className="me-h2">Event details</h2>
            <OrnamentDivider />
            <EventDetails event={mehndi} />
          </section>

          <section className="me-section me-countdown" aria-labelledby="me-count-h">
            <h2 id="me-count-h" className="me-h2">Counting down to the Mehndi</h2>
            <OrnamentDivider />
            <Countdown event={mehndi} />
          </section>

          <MehndiClosing />
        </main>
        <div className="me-footer-wrap"><Footer links={NAV} /></div>
      </div>
    </div>
  );
}
