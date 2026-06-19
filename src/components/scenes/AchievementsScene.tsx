import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function Trophy({
  position,
  color,
  shape,
}: {
  position: [number, number, number];
  color: string;
  shape: "cone" | "torus" | "oct";
}) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.6;
  });
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.8}>
      <group position={position}>
        <mesh ref={ref} position={[0, 0.5, 0]}>
          {shape === "cone" && <coneGeometry args={[0.45, 0.9, 6]} />}
          {shape === "torus" && <torusKnotGeometry args={[0.35, 0.12, 80, 16]} />}
          {shape === "oct" && <octahedronGeometry args={[0.55, 0]} />}
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.7}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
        <RoundedBox args={[0.9, 0.18, 0.9]} radius={0.04} position={[0, -0.1, 0]}>
          <meshStandardMaterial
            color="#1c2238"
            emissive={color}
            emissiveIntensity={0.15}
            metalness={0.8}
            roughness={0.3}
          />
        </RoundedBox>
      </group>
    </Float>
  );
}

export function AchievementsScene() {
  return (
    <Canvas camera={{ position: [0, 1, 5], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 4, 4]} intensity={1.3} color="#7CF6FF" />
      <pointLight position={[-3, 2, 2]} intensity={1} color="#C77DFF" />
      <pointLight position={[0, -2, 3]} intensity={0.6} color="#A6FFB8" />
      <Trophy position={[-1.8, 0, 0]} color="#7CF6FF" shape="cone" />
      <Trophy position={[0, 0.2, 0]} color="#C77DFF" shape="torus" />
      <Trophy position={[1.8, 0, 0]} color="#A6FFB8" shape="oct" />
      {/* floor reflection bar */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]}>
        <planeGeometry args={[8, 4]} />
        <meshBasicMaterial color="#0f1424" transparent opacity={0.6} />
      </mesh>
    </Canvas>
  );
}
