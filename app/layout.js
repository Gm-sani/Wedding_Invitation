import localFont from "next/font/local";
import { wedding } from "@/config/wedding";
import RouteVeil from "@/components/shared/RouteVeil";
import "./globals.css";

// Fonts are bundled locally (app/fonts) so nothing is fetched from Google at dev/build time.
// Same families, weights and styles as before, exposed through the same CSS variables.
const serif = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--serif",
  display: "swap",
});
const script = localFont({
  src: [{ path: "./fonts/great-vibes-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--script",
  display: "swap",
});
// Playfair Display is a variable font (weights 400-900), so 500/600 keep working.
const display = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--display",
  display: "swap",
});
const arabic = localFont({
  src: [{ path: "./fonts/amiri-arabic-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--arabic",
  display: "swap",
});

const title = `${wedding.couple.short} · Wedding Invitation`;

export const metadata = {
  metadataBase: new URL(wedding.siteUrl),
  title: { default: title, template: `%s · ${wedding.couple.short}` },
  description: wedding.shareDescription,
  openGraph: { title, description: wedding.shareDescription, siteName: title, type: "website", locale: "en_PK" },
  twitter: { card: "summary_large_image", title, description: wedding.shareDescription },
  // A private invitation shared by link: keep it out of search results (link previews still work).
  robots: { index: false, follow: false },
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#150912" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${script.variable} ${display.variable} ${arabic.variable}`}>{children}<RouteVeil /></body>
    </html>
  );
}
