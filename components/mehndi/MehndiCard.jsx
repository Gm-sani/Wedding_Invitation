import { wedding } from "@/config/wedding";
import { mehndi } from "@/config/mehndi";
import InvitationCard from "@/components/shared/InvitationCard";
import { FloralCorner, OrnamentDivider } from "@/components/shared/DecorativeElements";

const corners = ["tl", "tr", "bl", "br"].map((c) => <FloralCorner key={c} className={`ic__corner ic__corner--${c}`} />);

// faint henna-leaf pattern behind the text
const pattern = (
  <svg className="ic__pattern" aria-hidden focusable="false">
    <defs>
      <pattern id="mehndi-leaf" width="44" height="44" patternUnits="userSpaceOnUse">
        <path d="M22 6C31 14 31 28 22 38C13 28 13 14 22 6Z" fill="none" stroke="#064E3B" strokeWidth=".8" />
        <path d="M22 12V34" stroke="#064E3B" strokeWidth=".5" />
        <circle cx="22" cy="22" r="1.4" fill="#E9A23B" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#mehndi-leaf)" opacity=".09" />
  </svg>
);

export default function MehndiCard() {
  const when = [mehndi.day, mehndi.dateLabel].filter(Boolean).join(", ");
  return (
    <InvitationCard className={`me-card-wrap${mehndi.placeholder ? " is-placeholder" : ""}`} corners={corners} pattern={pattern}>
      <p className="mc-bismillah" lang="ar" dir="rtl" aria-label={wedding.bismillahMeaning}>﷽</p>
      <p className="mc-host">{mehndi.hosts}</p>
      <p className="mc-line">{mehndi.inviteLine}</p>
      <h2 className="mc-names">
        <span>{wedding.bride.full}</span>
        <em aria-hidden>&amp;</em>
        <span>{wedding.groom.full}</span>
      </h2>
      <p className="mc-parents">Daughter of {wedding.bride.parents}</p>
      {/* <p className="mc-parents">Son of {wedding.groom.parents}</p> */}
      <OrnamentDivider className="mc-orn" />
      <p className="mc-ar" lang="ur" dir="rtl">{mehndi.arabic}</p>
      <p className="mc-event">{mehndi.title}</p>
      <p className="mc-sub">{mehndi.subtitle}</p>
      <div className="mc-when">
        <p className="mc-date">{when}</p>
        <p className="mc-time">{mehndi.timeLabel}</p>
      </div>
      <p className="mc-venue">{mehndi.venue.name}</p>
      <p className="mc-address">{mehndi.venue.address}</p>
    </InvitationCard>
  );
}
