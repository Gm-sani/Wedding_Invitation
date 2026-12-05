import "./shared.css";
import TransitionLink from "@/components/shared/TransitionLink";
import { wedding } from "@/config/wedding";
import ShareButton from "./ShareButton";

/** Shared closing footer: couple's names, links to the other function(s), and WhatsApp share. */
export default function Footer({ links = [] }) {
  return (
    <footer className="hm-footer">
      <p className="hm-footer__names">{wedding.couple.short}</p>
      <p className="hm-footer__blessing">{wedding.blessing}</p>
      {links.length > 0 && (
        <nav aria-label="Invitations" className="hm-footer__nav">
          {links.map((l) => <TransitionLink key={l.href} href={l.href}>{l.label}</TransitionLink>)}
        </nav>
      )}
      <ShareButton text={wedding.shareText} />
    </footer>
  );
}
