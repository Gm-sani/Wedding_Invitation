// Builds and downloads an .ics file so guests can add an event to their calendar.
const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");

export function downloadIcs(event) {
  if (!event.startISO) return;
  const end = event.endISO || new Date(new Date(event.startISO).getTime() + 3 * 3600 * 1000).toISOString();
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "BEGIN:VEVENT",
    `UID:${event.key}@wedding-invitation`,
    `DTSTAMP:${fmt(new Date().toISOString())}`,
    `DTSTART:${fmt(event.startISO)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${event.calendarTitle}`,
    `LOCATION:${[event.venue.name, event.venue.address].filter(Boolean).join(", ").replace(/,/g, "\\,")}`,
    "END:VEVENT", "END:VCALENDAR",
  ];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
  a.download = `${event.key}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
