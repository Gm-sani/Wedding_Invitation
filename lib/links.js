// Small URL helpers shared by pages.

export function directionsUrl(event) {
  const { mapsUrl, mapsQuery } = event.venue;
  if (mapsUrl) return mapsUrl;
  if (mapsQuery) return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`;
  return "";
}

export function whatsappShareUrl(text, url = "") {
  return `https://wa.me/?text=${encodeURIComponent([text, url].filter(Boolean).join("\n"))}`;
}
