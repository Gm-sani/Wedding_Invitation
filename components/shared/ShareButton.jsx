"use client";
import "./shared.css";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappShareUrl } from "@/lib/links";

/** Opens WhatsApp with a ready-made message and this site's link. */
export default function ShareButton({ text, label = "Share on WhatsApp" }) {
  const [href, setHref] = useState(() => whatsappShareUrl(text));
  useEffect(() => { setHref(whatsappShareUrl(text, window.location.origin)); }, [text]);
  return (
    <a className="hm-share" href={href} target="_blank" rel="noopener noreferrer">
      <MessageCircle size={18} aria-hidden /> {label}
    </a>
  );
}
