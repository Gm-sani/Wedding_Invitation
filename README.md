# Royal Wedding Invitation (Mehndi + Barat)

Next.js 14 (App Router, JavaScript) · GSAP + ScrollTrigger · Framer Motion · React Three Fiber · Tailwind.
Routes: `/` (both invitations), `/mehndi`, `/barat`. No backend, database, RSVP, gallery or login.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # always run this once before deploying

## 1. Fill in your details (only these files)
| File | What to change |
| --- | --- |
| `config/wedding.js` | names, parents (add the groom's parents to show them on the Barat card), wording, WhatsApp message |
| `config/mehndi.js` | everything in [square brackets]: date, day, time, venue, address, hosts, `startISO` (for the countdown), `mapsQuery` (for directions), then set `placeholder: false` |
| `config/barat.js` | date, time, venue, address, schedule |
| `config/theme.js` | colours |

Before sharing, check: the Barat header says **12:00 PM onwards** but the schedule starts at **1:00 PM**. Make them agree.

## 2. Optional music
Add `public/audio/mehndi.mp3` and `public/audio/barat.mp3`. Music starts only when a guest taps the envelope.
The music button appears only when the file exists (checked on the server, so a missing file never causes a 404). Restart `npm run dev` after adding one.

## 3. Deploy on Vercel (free)
1. Put the project in a GitHub repository (or run `npx vercel` from the project folder).
2. On vercel.com choose **Add New → Project**, import the repository. Framework is detected as Next.js. Click **Deploy**.
3. In **Project → Settings → Environment Variables** add `NEXT_PUBLIC_SITE_URL` = your final address, e.g. `https://ansha-abdullah.vercel.app` (or your own domain). Redeploy once.
4. Optional: **Settings → Domains** to attach your own domain.
5. Share the home link (`/`) on WhatsApp. It shows both functions. You can also share `/mehndi` or `/barat` on their own.

WhatsApp keeps old link previews. If you change names or dates after sharing, add `?v=2` to the link to force a fresh preview.

## 4. Test before sending (5 minutes)
- iPhone Safari, Android Chrome, and WhatsApp's own browser: open the link from a chat.
- Tap the envelope on both pages; scroll to the end; tap Directions, Add to calendar, and Share on WhatsApp.
- Music: tap the envelope, pause, mute; switch apps and come back.
- Turn on your phone's "Reduce motion": pages should still show everything, without animation.

## Project map
- `app/` routes, metadata, preview images, error pages
- `components/shared/` envelope, countdown, event details, header/footer, music, page-transition link
- `components/mehndi/`, `components/barat/` the two designs
- `components/three/` Three.js envelope (loaded only on capable devices; CSS envelope is the fallback)
- `animations/` GSAP helpers · `config/` your content · `hooks/`, `lib/` small utilities
