import * as THREE from "three";

/** Resolve a CSS variable such as --script to the real font-family stack next/font generated. */
export function cssFamily(variable) {
  const el = document.createElement("span");
  el.style.cssText = `position:absolute;visibility:hidden;font-family:var(${variable})`;
  document.body.appendChild(el);
  const family = getComputedStyle(el).fontFamily;
  el.remove();
  return family;
}

const toTexture = (canvas) => {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

/** Draws the invitation card face and the wax-seal monogram onto canvases (no image files needed). */
export async function buildTextures({ theme, arabic, names, initials }) {
  const script = cssFamily("--script"), ar = cssFamily("--arabic"), display = cssFamily("--display");
  try {
    await Promise.all([
      document.fonts.load(`100px ${ar}`, arabic),
      document.fonts.load(`100px ${script}`, names),
      document.fonts.load(`100px ${script}`, initials.join("&")),
      document.fonts.load(`100px ${display}`, "&"),
    ]);
  } catch { /* fall back to whatever is available */ }

  // ---- card face
  const card = document.createElement("canvas");
  card.width = 1024; card.height = 640;
  let g = card.getContext("2d");
  g.fillStyle = theme.cream; g.fillRect(0, 0, 1024, 640);
  g.strokeStyle = "#C9A45C"; g.lineWidth = 4; g.strokeRect(26, 26, 972, 588);
  g.lineWidth = 1.5; g.strokeRect(40, 40, 944, 560);
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = theme.base; g.font = `190px ${ar}`; g.fillText(arabic, 512, 250);
  g.fillStyle = "#8A5A0E"; g.font = `118px ${script}`; g.fillText(names, 512, 450);

  // ---- seal face
  const seal = document.createElement("canvas");
  seal.width = 512; seal.height = 512;
  g = seal.getContext("2d");
  const grad = g.createRadialGradient(170, 150, 20, 256, 256, 270);
  grad.addColorStop(0, "#F6D58A"); grad.addColorStop(0.55, "#C9A45C"); grad.addColorStop(1, "#8F6B25");
  g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(107,74,18,.55)"; g.lineWidth = 6;
  g.beginPath(); g.arc(256, 256, 196, 0, 6.2832); g.stroke();
  g.textAlign = "center"; g.textBaseline = "middle";
  const mono = `${initials[0]}&${initials[1]}`;
  g.font = `190px ${script}`;
  g.fillStyle = "rgba(255,240,200,.55)"; g.fillText(mono, 258, 270); // light edge
  g.fillStyle = "#6B4A12"; g.fillText(mono, 256, 266); // dark ink

  return { card: toTexture(card), seal: toTexture(seal) };
}
