"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/animations/gsapConfig";
import { clipReveal, drawEdges, fadeIn, maskRevealOnScroll, openDivider, parallax, revealUp } from "@/animations/scrollAnimations";
import { themeStyle, themes } from "@/config/theme";
import { barat } from "@/config/barat";
import { mehndi } from "@/config/mehndi";
import GoldParticles from "@/components/shared/GoldParticles";
import ScrollProgress from "@/components/shared/ScrollProgress";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import Countdown from "@/components/shared/Countdown";
import MusicController from "@/components/shared/MusicController";
import EventDetails from "@/components/shared/EventDetails";
import { OrnamentDivider } from "@/components/shared/DecorativeElements";
import BaratEnvelope from "./BaratEnvelope";
import RoyalHero from "./RoyalHero";
import BaratCard from "./BaratCard";
import ScratchCard from "./ScratchCard";
import BaratTimeline from "./BaratTimeline";
import BaratClosing from "./BaratClosing";
import "./barat.css";

const NAV = [{ href: "/", label: "Home" }, { href: mehndi.route, label: "Mehndi" }];

export default function BaratPage({ musicSrc = null }) {
  const root = useRef(null);
  const music = useRef(null);
  const main = useRef(null);
  const [revealed, setRevealed] = useState(false); // page visible and interactive
  const [gone, setGone] = useState(false); // envelope stage removed

  // keep keyboard and screen-reader focus on the envelope until it opens (React 18 ignores an inert prop)
  useEffect(() => { main.current?.toggleAttribute("inert", !revealed); }, [revealed]);

  // no scrolling while the envelope is closed (always restored on leave)
  useEffect(() => {
    document.body.style.overflow = revealed ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [revealed]);

  // scroll animations: each reveal plays once, one gentle parallax, one scrubbed line. Nothing is pinned.
  useEffect(() => {
    if (!revealed || prefersReducedMotion()) return;
    const el = root.current;
    const has = (s) => el.querySelector(s);
    const ctx = gsap.context(() => {
      parallax(".br-art", { y: 60, trigger: ".br-hero" });
      if (has(".bc")) { clipReveal(".bc"); fadeIn(".bc__corner", { trigger: ".bc", start: "top 60%" }); }
      el.querySelectorAll(".br-h2").forEach((h) => maskRevealOnScroll(h, { trigger: h }));
      el.querySelectorAll(".br-section > .sh-orn").forEach((o) => openDivider(o, { trigger: o }));
      const panel = has(".sh-details");
      if (panel) { revealUp(panel, { trigger: panel, y: 40 }); drawEdges(panel); }
      if (has(".sh-count__box")) revealUp(".sh-count__box", { trigger: ".sh-count", stagger: 0.12, y: 24 });
      revealUp(".br-scratch", { trigger: ".br-scratch", y: 30 });
      gsap.fromTo(".br-tl__line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".br-tl", start: "top 70%", end: "bottom 65%", scrub: 0.4 } });
      gsap.utils.toArray(".br-tl__item").forEach((item) => revealUp(item, { trigger: item, y: 26, start: "top 88%" }));
      revealUp(".br-closing > :not(.sh-petals):not(.sh-orn)", { trigger: ".br-closing", stagger: 0.18 });
    }, el);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [revealed]);

  return (
    <div ref={root} className="br-page" style={themeStyle("barat")}>
      {!gone && <BaratEnvelope onOpen={() => music.current?.start()} onReveal={() => setRevealed(true)} onDone={() => setGone(true)} />}

      <MusicController ref={music} src={musicSrc} visible={revealed} />

      <div ref={main} className="br-main">
        {revealed && (
          <>
            <GoldParticles color={themes.barat.particle} />
            <ScrollProgress />
            <Header links={NAV.slice(1)} />
          </>
        )}
        <main>
          <RoyalHero revealed={revealed} />

          <section id="invitation" className="br-section br-card-sec" aria-label="Invitation card">
            <BaratCard />
          </section>

          <section className="br-section br-details-sec" aria-labelledby="br-details-h">
            <h2 id="br-details-h" className="br-h2">Event details</h2>
            <OrnamentDivider />
            <EventDetails event={barat} />
          </section>

          <section className="br-section br-count-sec" aria-labelledby="br-count-h">
            <h2 id="br-count-h" className="br-h2">Counting down to the Barat</h2>
            <OrnamentDivider />
            <Countdown event={barat} />
          </section>

          <section className="br-section br-scratch-sec" aria-labelledby="br-scratch-h">
            <h2 id="br-scratch-h" className="br-h2">Save the date</h2>
            <OrnamentDivider />
            <ScratchCard event={barat} />
          </section>

          <section className="br-section br-tl-sec" aria-labelledby="br-tl-h">
            <h2 id="br-tl-h" className="br-h2">The day, step by step</h2>
            <OrnamentDivider />
            <BaratTimeline />
          </section>

          <BaratClosing />
        </main>
        <div className="br-footer-wrap"><Footer links={NAV} /></div>
      </div>
    </div>
  );
}
