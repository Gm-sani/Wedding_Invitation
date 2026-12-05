"use client";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useCountdown } from "@/hooks/useCountdown";

const pad = (n) => String(n).padStart(2, "0");
const UNITS = [["d", "days"], ["h", "hours"], ["m", "minutes"], ["s", "seconds"]];

function Digit({ value }) {
  return (
    <span className="sh-digit">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.b key={value} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          {value}
        </motion.b>
      </AnimatePresence>
    </span>
  );
}

/** Live countdown to event.startISO. Shows a plain note until a date is set. */
export default function Countdown({ event, doneMessage = "The celebration has begun." }) {
  const t = useCountdown(event.startISO);

  if (!event.startISO) {
    return <p className="sh-note">The countdown will start once the date is added in config/{event.key}.js.</p>;
  }
  if (t?.done) return <p className="sh-note sh-note--done">{doneMessage}</p>;

  return (
    <MotionConfig reducedMotion="user">
      <div className="sh-count" role="timer" aria-label={`Time until the ${event.title}`}>
        {UNITS.map(([k, label]) => (
          <div className="sh-count__box" key={k}>
            <Digit value={t ? pad(t[k]) : "--"} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </MotionConfig>
  );
}
