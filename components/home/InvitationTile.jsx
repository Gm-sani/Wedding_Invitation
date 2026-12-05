import TransitionLink from "@/components/shared/TransitionLink";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { themeStyle } from "@/config/theme";
import TileArt from "./TileArt";

/** One invitation "doorway" on the homepage. The whole tile is a single link. */
export default function InvitationTile({ event }) {
  const when = [event.day, event.dateLabel].filter(Boolean).join(", ");
  const rows = [
    [CalendarDays, when],
    [Clock, event.timeLabel],
    [MapPin, event.venue.name],
  ];

  return (
    <TransitionLink
      href={event.route}
      className={`hm-tile${event.placeholder ? " is-placeholder" : ""}`}
      style={themeStyle(event.theme)}
      aria-label={`View the ${event.title} invitation`}
    >
      <div className="hm-tile__inner">
        <TileArt theme={event.theme} />
        <div className="hm-tile__body">
          <p className="hm-tile__arabic" lang="ur" dir="rtl">{event.arabic}</p>
          <h3 className="hm-tile__title">{event.title}</h3>
          <p className="hm-tile__subtitle">{event.subtitle}</p>
          <span className="hm-tile__rule" aria-hidden />
          <ul className="hm-tile__rows">
            {rows.map(([Icon, text], i) => (
              <li key={i}><Icon size={16} aria-hidden /><span>{text}</span></li>
            ))}
          </ul>
          <span className="hm-cta">View invitation <ArrowRight size={16} aria-hidden /></span>
        </div>
      </div>
    </TransitionLink>
  );
}
