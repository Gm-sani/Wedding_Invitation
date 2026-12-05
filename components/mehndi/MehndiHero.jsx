"use client";
import { useRef } from "react";
import { CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/animations/gsapConfig";
import { maskReveal } from "@/animations/textAnimations";
import { useIsoLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { wedding } from "@/config/wedding";
import { mehndi } from "@/config/mehndi";
import { HangingGarlands } from "@/components/shared/DecorativeElements";

export default function MehndiHero({ revealed }) {
  const root = useRef(null);

  // runs once, the moment the envelope hands over to the page
  useIsoLayoutEffect(() => {
    if (!revealed || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".sh-strand", { yPercent: -100, duration: 1.6, stagger: 0.12, ease: "power3.out" })
        .from(".me-hero__bismillah", { opacity: 0, y: 12, duration: 1 }, "-=1.1")
        .add(maskReveal(".me-name", { stagger: 0.25, duration: 1.3 }), "-=0.7")
        .from(".me-hero__ar, .me-hero__title, .me-hero__sub", { opacity: 0, y: 18, duration: 1, stagger: 0.14 }, "-=0.7")
        .from(".me-hero__msg, .me-hero__facts > *, .me-hero__down", { opacity: 0, y: 14, duration: 0.9, stagger: 0.12 }, "-=0.5");
    }, root);
    return () => ctx.revert();
  }, [revealed]);

  const when = [mehndi.day, mehndi.dateLabel].filter(Boolean).join(", ");

  return (
    <section ref={root} className={`me-hero${mehndi.placeholder ? " is-placeholder" : ""}`}>
      <HangingGarlands />
      <div className="me-hero__inner">
        <p className="me-hero__bismillah" lang="ar" dir="rtl" aria-label={wedding.bismillahMeaning}>﷽</p>
        <p className="me-names" aria-label={`${wedding.bride.full} and ${wedding.groom.full}`}>
          <span className="me-name">{wedding.bride.full}</span>
          <span className="me-amp" aria-hidden>&amp;</span>
          <span className="me-name">{wedding.groom.full}</span>
        </p>
        <p className="me-hero__ar" lang="ur" dir="rtl">{mehndi.arabic}</p>
        <h1 className="me-hero__title">{mehndi.title}</h1>
        <p className="me-hero__sub">{mehndi.subtitle}</p>
        <p className="me-hero__msg">{mehndi.message}</p>
        <ul className="me-hero__facts">
          <li><CalendarDays size={18} aria-hidden /><span>{when}</span></li>
          <li><MapPin size={18} aria-hidden /><span>{mehndi.venue.name}</span></li>
        </ul>
      </div>
      <a className="me-hero__down" href="#invitation" aria-label="Scroll to the invitation card"><ChevronDown size={26} aria-hidden /></a>
    </section>
  );
}
