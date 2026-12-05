"use client";
import { useRef } from "react";
import { useTilt } from "@/hooks/useTilt";
import { wedding } from "@/config/wedding";
import { barat } from "@/config/barat";
import { isPlaceholder } from "@/lib/placeholders";
import { GoldCorner, OrnamentDivider } from "@/components/shared/DecorativeElements";

/** The main Barat invitation: burgundy arch-shaped card, double gold border, embossed gold type. */
export default function BaratCard() {
  const frame = useRef(null);
  useTilt(frame, 5);
  // the groom's parents are only printed once real names replace the placeholder in config/wedding.js
  const groomParents = isPlaceholder(wedding.groom.parents) ? null : wedding.groom.parents;

  return (
    <div className="bc">
      <div ref={frame} className="bc__frame">
        <svg className="bc__finial" viewBox="0 0 34 34" aria-hidden focusable="false">
          <path d="M17 2l9 12-9 7-9-7z" fill="#E8D6AD" stroke="#C9A45C" strokeWidth="1" />
          <circle cx="17" cy="28" r="2.6" fill="#C9A45C" />
        </svg>

        <p className="bc-bismillah" lang="ar" dir="rtl" aria-label={wedding.bismillahMeaning}>﷽</p>
        <p className="bc-parents">{wedding.bride.parents}</p>
        <p className="bc-line">{barat.inviteLine}</p>

        <h2 className="bc-names">
          <span>{wedding.bride.full}</span>
          <em>with</em>
          <span>{wedding.groom.full}</span>
        </h2>
        {groomParents && <p className="bc-line">Son of {groomParents}</p>}

        <OrnamentDivider className="bc-orn" />

        <p className="bc-ar" lang="ur" dir="rtl">{barat.arabic}</p>
        <p className="bc-event">{barat.title}</p>
        <p className="bc-sub">{barat.subtitle}</p>

        <div className="bc-when">
          <p className="bc-day">{barat.day}</p>
          <p className="bc-date">{barat.dateLabel}</p>
          <p className="bc-time">{barat.timeLabel}</p>
        </div>

        <p className="bc-venue">{barat.venue.name}</p>
        <p className="bc-address">{barat.venue.address}</p>

        <GoldCorner className="bc__corner bc__corner--bl" />
        <GoldCorner className="bc__corner bc__corner--br" />
      </div>
    </div>
  );
}
