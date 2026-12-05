/** @type {import('next').NextConfig} */
module.exports = {
  poweredByHeader: false,
  // import only the icons / helpers that are actually used
  experimental: { optimizePackageImports: ["lucide-react", "@react-three/drei"] },
  // Icons and preview images are static PNGs in app/ (served at /icon.png etc.).
  // Keep the old extension-less URLs working for bookmarks and cached link previews.
  async rewrites() {
    return [
      { source: "/icon", destination: "/icon.png" },
      { source: "/apple-icon", destination: "/apple-icon.png" },
      { source: "/opengraph-image", destination: "/opengraph-image.png" },
      { source: "/mehndi/opengraph-image", destination: "/mehndi/opengraph-image.png" },
      { source: "/barat/opengraph-image", destination: "/barat/opengraph-image.png" },
    ];
  },
};
