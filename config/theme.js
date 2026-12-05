// Single source of truth for colours. Each theme becomes CSS variables
// (--t-deep, --t-base, ...) via themeStyle(), so components never hard-code hex values.
export const themes = {
  home: {
    deep: "#150912",
    base: "#241024",
    accent: "#C9A45C",
    gold: "#C9A45C",
    champagne: "#E8D6AD",
    cream: "#F8F1E5",
    glow: "rgba(201,164,92,0.30)",
    particle: "201,164,92",
  },
  mehndi: {
    deep: "#022C22",
    base: "#064E3B",
    accent: "#E9A23B", // marigold
    gold: "#C9A45C",
    champagne: "#E8D6AD",
    cream: "#F8F1E5",
    glow: "rgba(233,162,59,0.38)",
    particle: "233,162,59",
  },
  barat: {
    deep: "#3D0718",
    base: "#5A1028",
    accent: "#E8D6AD", // champagne
    gold: "#C9A45C",
    champagne: "#E8D6AD",
    cream: "#F8F2E8",
    glow: "rgba(232,214,173,0.32)",
    particle: "201,164,92",
  },
};

/** Inline style object that applies a theme's CSS variables to an element. */
export function themeStyle(name) {
  const t = themes[name] ?? themes.home;
  return Object.fromEntries(Object.entries(t).map(([k, v]) => [`--t-${k}`, v]));
}
