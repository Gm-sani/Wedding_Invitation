/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // legacy Barat palette (still used by the current Barat page)
        wine: { DEFAULT: "#2a0509", 2: "#3a0d14", 3: "#4f0c15" },
        gold: { DEFAULT: "#e8b85a", d: "#c39a3f", l: "#f5dc8a" },
        cream: "#f6e3b8",
        // new design-system palettes (mirror config/theme.js)
        mehndi: { deep: "#022C22", DEFAULT: "#064E3B", marigold: "#E9A23B", gold: "#C9A45C", cream: "#F8F1E5" },
        barat: { deep: "#3D0718", DEFAULT: "#5A1028", gold: "#C9A45C", champagne: "#E8D6AD", cream: "#F8F2E8" },
      },
      fontFamily: {
        serif: ["var(--serif)", "serif"],
        script: ["var(--script)", "cursive"],
        display: ["var(--display)", "serif"],
        arabic: ["var(--arabic)", "serif"],
      },
      keyframes: {
        bob: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(8px)" } },
        twinkle: { "0%,100%": { opacity: ".2" }, "50%": { opacity: "1" } },
      },
      animation: { bob: "bob 2s ease-in-out infinite", twinkle: "twinkle 3s ease-in-out infinite" },
    },
  },
  plugins: [],
};
