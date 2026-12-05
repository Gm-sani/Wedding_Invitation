"use client";
import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/animations/gsapConfig";
import { maskReveal } from "@/animations/textAnimations";
import { useIsoLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { wedding } from "@/config/wedding";
import { mehndi } from "@/config/mehndi";
import { barat } from "@/config/barat";
import { themeStyle } from "@/config/theme";
import Monogram from "@/components/shared/Monogram";
import GoldParticles from "@/components/shared/GoldParticles";
import Footer from "@/components/shared/Footer";
import InvitationTile from "./InvitationTile";
import "./home.css";

export default function HomePage() {
  const root = useRef(null);

  // One orchestrated entrance: monogram draws, names are inked in, the two invitations rise.
  useIsoLayoutEffect(() => {
    const el = root.current;
    el.dataset.pending = "false"; // reveal the page; start states are applied below before paint
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hm-mono-ring", { strokeDashoffset: 1, duration: 1.6, ease: "power2.inOut", stagger: 0.2 })
        .from(".hm-mono-letter", { opacity: 0, y: 8, duration: 0.9, stagger: 0.1 }, "-=0.9")
        .from(".hm-bismillah", { opacity: 0, duration: 1 }, "-=0.6")
        .add(maskReveal(".hm-name", { stagger: 0.25, duration: 1.3 }), "-=0.5")
        .from(".hm-message", { opacity: 0, y: 14, duration: 1 }, "-=0.7")
        .from(".hm-both", { opacity: 0, duration: 0.9 }, "-=0.4")
        .from(".hm-tile", { opacity: 0, y: 48, duration: 1.1, stagger: 0.18, clearProps: "transform,opacity" }, "-=0.5");
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={root} className="hm-root" data-pending="true" style={themeStyle("home")}>
      <noscript><style>{`.hm-root .hm-content{visibility:visible!important}`}</style></noscript>
      <GoldParticles color={themeStyle("home")["--t-particle"]} />

      <div className="hm-content">
        <header className="hm-intro">
          <Monogram className="hm-mono" initials={wedding.couple.initials} />
          <p className="hm-bismillah" lang="ar" dir="rtl" aria-label={wedding.bismillahMeaning}>﷽</p>
          <h1 className="hm-names">
            <span className="hm-name">{wedding.bride.full}</span>
            <span className="hm-amp" aria-hidden>&amp;</span>
            <span className="hm-name">{wedding.groom.full}</span>
          </h1>
          <p className="hm-message">{wedding.invitationMessage}</p>
        </header>

        <section className="hm-events" aria-labelledby="hm-both">
          <h2 id="hm-both" className="hm-both">{wedding.invitesBothHeading}</h2>
          <div className="hm-grid">
            <InvitationTile event={mehndi} />
            <InvitationTile event={barat} />
          </div>
        </section>

        <Footer links={[{ href: mehndi.route, label: "Mehndi" }, { href: barat.route, label: "Barat" }]} />
      </div>
    </main>
  );
}
