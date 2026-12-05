"use client";
import { useRef } from "react";
import { CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/animations/gsapConfig";
import { maskReveal } from "@/animations/textAnimations";
import { useIsoLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { wedding } from "@/config/wedding";
import { barat } from "@/config/barat";
import Petals from "@/components/shared/Petals";
import HeroArt from "./HeroArt";

export default function RoyalHero({ revealed }) {
  const root = useRef(null);

  // plays once, the moment the curtains start to part
  useIsoLayoutEffect(() => {
    if (!revealed || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".br-art__svg", { scale: 1.25 }, { scale: 1, duration: 3.2, ease: "power2.out" }, 0)
        .from(".br-bismillah, .br-meaning", { opacity: 0, y: 14, duration: 1, stagger: 0.12 }, 0.5)
        .from(".br-parents, .br-req", { opacity: 0, y: 16, duration: 1, stagger: 0.12 }, "-=0.6")
        .add(maskReveal(".br-name", { stagger: 0.3, duration: 1.3 }), "-=0.5")
        .from(".br-with, .br-hero__ar, .br-hero__title", { opacity: 0, y: 16, duration: 1, stagger: 0.12 }, "-=0.8")
        .from(".br-hero__facts > *, .br-hero__down", { opacity: 0, y: 14, duration: 0.9, stagger: 0.12 }, "-=0.5");
    }, root);
    return () => ctx.revert();
  }, [revealed]);

  return (
    <section ref={root} className="br-hero">
      <HeroArt />
      <Petals count={12} />
      <div className="br-hero__inner">
        <p className="br-bismillah" lang="ar" dir="rtl" aria-label={wedding.bismillahMeaning}>﷽</p>
        <p className="br-meaning">{wedding.bismillahMeaning}</p>
        <p className="br-parents">{wedding.bride.parents}</p>
        <p className="br-req">{barat.inviteLine}</p>
        <p className="br-names" aria-label={`${wedding.bride.full} with ${wedding.groom.full}`}>
          <span className="br-name">{wedding.bride.full}</span>
          <span className="br-with" aria-hidden>with</span>
          <span className="br-name">{wedding.groom.full}</span>
        </p>
        <p className="br-hero__ar" lang="ur" dir="rtl">{barat.arabic}</p>
        <h1 className="br-hero__title">{barat.title}</h1>
        <ul className="br-hero__facts">
          <li><CalendarDays size={18} aria-hidden /><span>{barat.day}, {barat.dateLabel}</span></li>
          <li><MapPin size={18} aria-hidden /><span>{barat.venue.name}</span></li>
        </ul>
      </div>
      <a className="br-hero__down" href="#invitation" aria-label="Scroll to the invitation card"><ChevronDown size={26} aria-hidden /></a>
    </section>
  );
}
