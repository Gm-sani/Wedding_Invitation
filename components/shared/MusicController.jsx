"use client";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/animations/gsapConfig";
import "./shared.css";

const TARGET_VOLUME = 0.6;
const PREF_KEY = "wedding-music";
const readPref = () => { try { return localStorage.getItem(PREF_KEY); } catch { return null; } };
const savePref = (v) => { try { localStorage.setItem(PREF_KEY, v); } catch { /* private mode: ignore */ } };

/**
 * Optional background music for one page.
 * - Never autoplays: the page calls ref.start() from the envelope tap (a real user gesture).
 * - `src` is resolved on the server (lib/audio.js): it is null when the mp3 is not in /public/audio,
 *   so no request is made, nothing 404s and the control never appears. A file that fails to load hides it too.
 * - Remembers if a guest turned it off, pauses while the tab is hidden, and fades in gently.
 */
const MusicController = forwardRef(function MusicController({ src, visible = true }, ref) {
  const audio = useRef(null);
  const available = useRef(Boolean(src));
  const resume = useRef(false);
  const [ok, setOk] = useState(Boolean(src));
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const fail = useCallback(() => { available.current = false; setOk(false); }, []);

  // no file configured / found on the server: keep the control hidden (no network probe needed)
  useEffect(() => { if (!src) fail(); }, [src, fail]);

  const start = useCallback(() => {
    const a = audio.current;
    if (!a || !available.current || readPref() === "off") return;
    const quick = prefersReducedMotion();
    a.volume = quick ? TARGET_VOLUME : 0;
    // play() is called synchronously inside the tap handler, which is what mobile browsers require
    a.play().then(() => { if (!quick) gsap.to(a, { volume: TARGET_VOLUME, duration: 2, ease: "none" }); }).catch(() => {});
  }, []);
  useImperativeHandle(ref, () => ({ start }), [start]);

  // be polite: pause when the guest switches app or tab, resume when they come back
  useEffect(() => {
    const onVis = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden) { resume.current = !a.paused; a.pause(); }
      else if (resume.current) { resume.current = false; a.play().catch(() => {}); }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      const a = audio.current;
      if (a) { gsap.killTweensOf(a); a.pause(); }
    };
  }, []);

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (playing) { a.pause(); savePref("off"); }
    else { savePref("on"); gsap.killTweensOf(a); a.volume = TARGET_VOLUME; a.play().catch(() => {}); }
  };
  const toggleMute = () => { const a = audio.current; if (a) { a.muted = !a.muted; setMuted(a.muted); } };

  return (
    <>
      <audio ref={audio} src={src || undefined} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={fail} />
      {ok && visible && (
        <div className="sh-music" role="group" aria-label="Background music">
          <button type="button" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"} aria-pressed={playing}>
            {playing ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
          </button>
          <span className={`sh-music__eq${playing && !muted ? " is-on" : ""}`} aria-hidden><i /><i /><i /></span>
          <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute music" : "Mute music"} aria-pressed={muted}>
            {muted ? <VolumeX size={18} aria-hidden /> : <Volume2 size={18} aria-hidden />}
          </button>
        </div>
      )}
    </>
  );
});

export default MusicController;
