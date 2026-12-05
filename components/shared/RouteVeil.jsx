"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { registerVeil, uncoverVeil } from "@/animations/routeVeil";

/** Mounted once in the root layout. Reveals the new page whenever the route changes. */
export default function RouteVeil() {
  const ref = useRef(null);
  const pathname = usePathname();
  useEffect(() => { registerVeil(ref.current); return () => registerVeil(null); }, []);
  useEffect(() => { uncoverVeil(); }, [pathname]);
  return (
    <div ref={ref} className="route-veil" aria-hidden>
      <svg viewBox="0 0 34 34" width="34" height="34"><path d="M17 2l9 12-9 7-9-7z" fill="#E8D6AD" stroke="#C9A45C" strokeWidth="1" /><circle cx="17" cy="28" r="2.6" fill="#C9A45C" /></svg>
    </div>
  );
}
