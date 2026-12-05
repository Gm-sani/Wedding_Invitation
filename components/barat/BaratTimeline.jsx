import { barat } from "@/config/barat";

/** Simple vertical schedule. The gold line fills as you scroll (see BaratPage). */
export default function BaratTimeline() {
  return (
    <ol className="br-tl">
      <span className="br-tl__track" aria-hidden><span className="br-tl__line" /></span>
      {barat.flow.map(([time, title, text]) => (
        <li key={time} className="br-tl__item">
          <span className="br-tl__dot" aria-hidden />
          <p className="br-tl__time">{time}</p>
          <h3 className="br-tl__title">{title}</h3>
          <p className="br-tl__text">{text}</p>
        </li>
      ))}
    </ol>
  );
}
