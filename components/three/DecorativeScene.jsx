"use client";
import { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";

// [x, y, size] as fractions of the visible area: a handful of gold diamonds drifting around the envelope.
const DIAMONDS = [[-0.4, 0.3, 0.07], [0.38, 0.34, 0.055], [-0.34, -0.32, 0.05], [0.42, -0.26, 0.075], [0.02, 0.44, 0.045]];

export default function DecorativeScene({ color = "#C9A45C" }) {
  const { viewport } = useThree();
  const unit = Math.min(viewport.width, viewport.height);
  const mat = useMemo(() => ({ color, metalness: 0.45, roughness: 0.4 }), [color]);
  return (
    <group>
      <Sparkles count={36} scale={[viewport.width * 0.95, viewport.height * 0.85, 2]} size={4} speed={0.25} opacity={0.8} color={color} />
      {DIAMONDS.map(([x, y, s], i) => (
        <Float key={i} speed={1 + i * 0.25} rotationIntensity={1.1} floatIntensity={1.1}>
          <mesh position={[x * viewport.width, y * viewport.height, -0.6]} scale={[s * unit * 0.6, s * unit * 0.9, s * unit * 0.6]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial {...mat} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
