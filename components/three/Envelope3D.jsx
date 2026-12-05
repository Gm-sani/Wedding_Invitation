"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { gsap } from "@/animations/gsapConfig";
import DecorativeScene from "./DecorativeScene";
import { buildTextures } from "./textures";

// Envelope geometry (world units). Matches the CSS envelope: 1.45 aspect, flap tip at 54% of the height.
const W = 3.2, H = 2.2, TIP_Y = H / 2 - 0.54 * H, FLAP_H = 0.54 * H, CARD_W = 2.8, CARD_H = 1.75, CARD_REST_Y = 0.15;
const clamp = THREE.MathUtils.clamp;
const smooth = (t) => t * t * (3 - 2 * t);

function Envelope({ rootRef, anchorRef, theme, event, couple, onReady }) {
  const group = useRef(), flapG = useRef(), cardM = useRef(), sealG = useRef();
  const els = useRef(null);
  const ptr = useRef({ x: 0, y: 0 });
  const tilt = useRef({ x: 0, y: 0 });
  const [tex, setTex] = useState(null);

  // materials built once per theme
  const m = useMemo(() => {
    const col = (h) => new THREE.Color(h);
    const base = col(theme.base), deep = col(theme.deep);
    const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.05, transparent: true, ...extra });
    return {
      back: std(base.clone().lerp(deep, 0.45)),
      front: std(base.clone().lerp(col("#ffffff"), 0.07)),
      flapFront: std(base.clone().lerp(col("#ffffff"), 0.14)),
      flapBack: std(deep, { side: THREE.BackSide }),
      card: std("#ffffff", { roughness: 0.9 }),
      gold: new THREE.MeshStandardMaterial({ color: "#C9A45C", roughness: 0.38, metalness: 0.55, transparent: true }),
      sealFace: new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.25, transparent: true, emissive: "#C9A45C", emissiveIntensity: 0.15 }),
      line: new THREE.LineBasicMaterial({ color: "#C9A45C", transparent: true, opacity: 0.7 }),
    };
  }, [theme]);

  const geo = useMemo(() => {
    const pocket = new THREE.Shape([new THREE.Vector2(-W / 2, H / 2), new THREE.Vector2(0, TIP_Y), new THREE.Vector2(W / 2, H / 2), new THREE.Vector2(W / 2, -H / 2), new THREE.Vector2(-W / 2, -H / 2)]);
    const flap = new THREE.Shape([new THREE.Vector2(-W / 2, 0), new THREE.Vector2(W / 2, 0), new THREE.Vector2(0, -FLAP_H)]);
    const v = (x, y) => new THREE.Vector3(x, y, 0);
    return {
      back: new THREE.PlaneGeometry(W, H),
      pocket: new THREE.ShapeGeometry(pocket),
      flap: new THREE.ShapeGeometry(flap),
      card: new THREE.PlaneGeometry(CARD_W, CARD_H),
      seal: new THREE.CylinderGeometry(0.3, 0.3, 0.07, 48),
      rim: new THREE.TorusGeometry(0.3, 0.032, 12, 48),
      face: new THREE.CircleGeometry(0.27, 48),
      folds: new THREE.BufferGeometry().setFromPoints([v(-W / 2, H / 2), v(0, TIP_Y), v(0, TIP_Y), v(W / 2, H / 2), v(-W / 2, -H / 2), v(0, TIP_Y), v(0, TIP_Y), v(W / 2, -H / 2)]),
      flapEdge: new THREE.BufferGeometry().setFromPoints([v(-W / 2, 0), v(0, -FLAP_H), v(0, -FLAP_H), v(W / 2, 0)]),
    };
  }, []);

  // draw card + seal textures (needs the page fonts), then tell the parent the 3D scene can take over
  useEffect(() => {
    let alive = true, made = null;
    buildTextures({ theme, arabic: event.arabic, names: couple.names, initials: couple.initials }).then((t) => {
      if (!alive) { t.card.dispose(); t.seal.dispose(); return; }
      made = t;
      m.card.map = t.card; m.card.needsUpdate = true;
      m.sealFace.map = t.seal; m.sealFace.needsUpdate = true;
      setTex(t);
    });
    return () => { alive = false; made?.card.dispose(); made?.seal.dispose(); };
  }, [theme, event.arabic, couple.names, couple.initials, m]);

  useEffect(() => { if (tex) onReady(); }, [tex, onReady]);

  // subtle pointer parallax (touch screens simply get the idle sway)
  useEffect(() => {
    const move = (e) => { ptr.current.x = (e.clientX / window.innerWidth - 0.5) * 2; ptr.current.y = (e.clientY / window.innerHeight - 0.5) * 2; };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  // free GPU memory when the stage is removed
  useEffect(() => () => { Object.values(m).forEach((x) => x.dispose()); Object.values(geo).forEach((x) => x.dispose()); }, [m, geo]);

  useFrame((state, dt) => {
    const root = rootRef.current, anchor = anchorRef.current;
    if (!root || !anchor || !group.current) return;
    if (!els.current) els.current = { flap: root.querySelector(".ev-flap"), card: root.querySelector(".ev-card"), seal: root.querySelector(".ev-seal"), env: root.querySelector(".ev-env") };
    const e = els.current, gp = gsap.getProperty;

    // read the GSAP timeline that drives the CSS version, so both stay in lockstep
    const flapP = clamp(-gp(e.flap, "rotationX") / 180, 0, 1);
    const cardP = clamp(-gp(e.card, "yPercent") / 62, 0, 1);
    const sealS = gp(e.seal, "scale"), sealO = clamp(gp(e.seal, "opacity"), 0, 1), sealR = gp(e.seal, "rotation");
    const envS = gp(e.env, "scale"), envO = clamp(gp(e.env, "opacity"), 0, 1);

    // sit exactly where the (invisible) HTML envelope is, at a width of min(88vw, 520px)
    const r = root.getBoundingClientRect(), a = anchor.getBoundingClientRect();
    const { viewport, size } = state;
    const cx = a.left + a.width / 2 - r.left, cy = a.top + a.height / 2 - r.top;
    const fit = ((Math.min(size.width * 0.88, 520) / size.width) * viewport.width) / W;
    group.current.position.set(((cx - r.width / 2) / r.width) * viewport.width, -((cy - r.height / 2) / r.height) * viewport.height, 0);
    group.current.scale.setScalar(fit * envS);

    // gentle tilt + sway
    const t = state.clock.elapsedTime, k = Math.min(1, dt * 4);
    tilt.current.x += (ptr.current.y * 0.1 + Math.sin(t * 0.9) * 0.03 - tilt.current.x) * k;
    tilt.current.y += (ptr.current.x * 0.14 + Math.sin(t * 0.7) * 0.04 - tilt.current.y) * k;
    group.current.rotation.set(tilt.current.x, tilt.current.y, 0);

    flapG.current.rotation.x = flapP * Math.PI; // hinge at the top edge, swings away from the viewer
    flapG.current.position.z = 0.06 - 0.09 * smooth(flapP); // drops behind the card once open
    cardM.current.position.y = CARD_REST_Y + cardP * 1.1;
    sealG.current.visible = sealO > 0.01;
    sealG.current.scale.setScalar(sealS);
    sealG.current.rotation.z = (sealR * Math.PI) / 180;
    m.sealFace.emissiveIntensity = 0.14 + 0.1 * Math.sin(t * 2.4);

    for (const key of ["back", "front", "flapFront", "flapBack", "card", "gold", "line"]) m[key].opacity = key === "line" ? 0.7 * envO : envO;
    m.sealFace.opacity = envO * sealO;
  });

  return (
    <group ref={group}>
      <mesh geometry={geo.back} material={m.back} renderOrder={1} />
      <mesh ref={cardM} geometry={geo.card} material={m.card} position={[0, CARD_REST_Y, 0.02]} renderOrder={2} />
      <mesh geometry={geo.pocket} material={m.front} position={[0, 0, 0.05]} renderOrder={3} />
      <lineSegments geometry={geo.folds} material={m.line} position={[0, 0, 0.052]} renderOrder={4} />
      <group ref={flapG} position={[0, H / 2, 0.06]}>
        <mesh geometry={geo.flap} material={m.flapFront} renderOrder={5} />
        <mesh geometry={geo.flap} material={m.flapBack} renderOrder={5} />
        <lineSegments geometry={geo.flapEdge} material={m.line} position={[0, 0, 0.002]} renderOrder={6} />
      </group>
      <group ref={sealG} position={[0, TIP_Y, 0.12]}>
        <mesh geometry={geo.seal} material={m.gold} rotation={[Math.PI / 2, 0, 0]} renderOrder={7} />
        <mesh geometry={geo.rim} material={m.gold} position={[0, 0, 0.035]} renderOrder={7} />
        <mesh geometry={geo.face} material={m.sealFace} position={[0, 0, 0.037]} renderOrder={8} />
      </group>
    </group>
  );
}

/** Full-stage transparent canvas. Pointer events pass through to the real (invisible) HTML button below. */
export default function Envelope3D({ rootRef, anchorRef, theme, event, couple, onReady, onFail }) {
  return (
    <Canvas
      flat
      dpr={[1, typeof window !== "undefined" && window.innerWidth < 700 ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 8], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none" }}
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", (ev) => { ev.preventDefault(); onFail(); })}
    >
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 4, 5]} intensity={2.3} />
      <pointLight position={[-3, 2, 3]} intensity={22} color="#FFD9A0" />
      <Envelope rootRef={rootRef} anchorRef={anchorRef} theme={theme} event={event} couple={couple} onReady={onReady} />
      <DecorativeScene color="#C9A45C" />
    </Canvas>
  );
}
