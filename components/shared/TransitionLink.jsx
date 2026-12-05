"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { prefersReducedMotion } from "@/animations/gsapConfig";
import { coverVeil } from "@/animations/routeVeil";
import { themes } from "@/config/theme";

const colorFor = (href) => (href.startsWith("/mehndi") ? themes.mehndi.deep : href.startsWith("/barat") ? themes.barat.deep : themes.home.deep);

/** A normal Next link that wipes the screen in the destination's colour first. Falls back to a plain link when needed. */
export default function TransitionLink({ href, onClick, children, ...rest }) {
  const router = useRouter();
  const pathname = usePathname();
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || rest.target === "_blank") return;
    if (href === pathname || prefersReducedMotion()) return;
    e.preventDefault();
    coverVeil(colorFor(href)).then(() => router.push(href));
  };
  return <Link href={href} onClick={handle} {...rest}>{children}</Link>;
}
