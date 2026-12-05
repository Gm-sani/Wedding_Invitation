"use client";
import { useRef } from "react";
import { useTilt } from "@/hooks/useTilt";

/**
 * Printed-stationery card shell: paper, double gold border, optional corner ornaments, subtle pointer tilt.
 * Theme it with CSS variables --ic-paper and --ic-ink. The outer element is free for scroll animations.
 */
export default function InvitationCard({ children, corners = null, pattern = null, className = "" }) {
  const paper = useRef(null);
  useTilt(paper);
  return (
    <div className={`ic ${className}`}>
      <div ref={paper} className="ic__paper">
        {pattern}
        <span className="ic__border ic__border--outer" aria-hidden />
        <span className="ic__border ic__border--inner" aria-hidden />
        {corners}
        <div className="ic__content">{children}</div>
      </div>
    </div>
  );
}
