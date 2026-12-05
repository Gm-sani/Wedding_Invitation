"use client";
import { CalendarDays, CalendarPlus, Clock, MapPin, Navigation, Sun } from "lucide-react";
import { directionsUrl } from "@/lib/links";
import { downloadIcs } from "@/lib/calendar";

/** Date, day, time, venue, address, directions and add-to-calendar for one event. */
export default function EventDetails({ event }) {
  const maps = directionsUrl(event);
  const items = [
    [CalendarDays, "Date", event.dateLabel],
    [Sun, "Day", event.day || "[Day]"],
    [Clock, "Time", event.timeLabel],
  ];

  return (
    <div className={`sh-details${event.placeholder ? " is-placeholder" : ""}`}>
      {["t", "r", "b", "l"].map((e) => <span key={e} className={`sh-details__edge sh-details__edge--${e}`} aria-hidden />)}
      <dl className="sh-details__when">
        {items.map(([Icon, label, value]) => (
          <div className="sh-details__item" key={label}>
            <Icon size={20} aria-hidden />
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="sh-details__item sh-details__where">
        <MapPin size={20} aria-hidden />
        <dt className="sh-visually-hidden">Venue</dt>
        <dd>
          <strong>{event.venue.name}</strong>
          <span>{event.venue.address}</span>
        </dd>
      </div>

      <div className="sh-details__actions">
        {maps ? (
          <a className="sh-btn" href={maps} target="_blank" rel="noopener noreferrer"><Navigation size={18} aria-hidden /> Get directions</a>
        ) 
        :
         (
          <p className="sh-note">Directions will appear once the venue is added in config/{event.key}.js.</p>
        )
        }
        {event.startISO && (
          <button type="button" className="sh-btn sh-btn--ghost" onClick={() => downloadIcs(event)}><CalendarPlus size={18} aria-hidden /> Add to calendar</button>
        )}
      </div>
    </div>
  );
}
