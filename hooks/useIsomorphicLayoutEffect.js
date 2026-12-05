import { useEffect, useLayoutEffect } from "react";

// useLayoutEffect on the client (runs before paint, so GSAP start states never flash),
// useEffect on the server (avoids the SSR warning).
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
