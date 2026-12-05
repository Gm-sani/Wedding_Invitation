import TransitionLink from "@/components/shared/TransitionLink";
import { wedding } from "@/config/wedding";

/** Slim fixed header: couple's names (home link) and links to the other invitation(s). */
export default function Header({ links = [] }) {
  return (
    <header className="sh-header">
      <TransitionLink href="/" className="sh-header__brand">{wedding.couple.short}</TransitionLink>
      <nav aria-label="Invitations">
        {links.map((l) => <TransitionLink key={l.href} href={l.href}>{l.label}</TransitionLink>)}
      </nav>
    </header>
  );
}
