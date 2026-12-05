import fs from "node:fs";
import path from "node:path";

/**
 * Server-only. Returns the public URL (e.g. "/audio/barat.mp3") when that file really exists
 * in /public, otherwise null. Pages pass the result to <MusicController>, so a missing mp3
 * never triggers a browser request (no 404) and the music control simply stays hidden.
 */
export function publicAudio(src) {
  if (typeof src !== "string" || !src.startsWith("/")) return null;
  try {
    const file = path.join(process.cwd(), "public", ...src.split("/").filter(Boolean));
    return fs.existsSync(file) ? src : null;
  } catch {
    return null;
  }
}
