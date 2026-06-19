import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Torus } from "@react-three/drei";
import * as THREE from "three";
import { interests } from "@/lib/portfolio-data";

function Core() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.x += dt * 0.4;
      ref.current.rotation.y += dt * 0.5;
    }
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.9, 1]} />
      <meshStandardMaterial
        color="#C77DFF"
        emissive="#C77DFF"
        emissiveIntensity={0.8}
        wireframe
      />
    </mesh>
  );
}

function Orbiter({
  radius,
  speed,
  color,
  yOffset = 0,
  label,
}: {
  radius: number;
  speed: number;
  color: string;
  yOffset?: number;
  label: string;
}) {
  const group = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * speed;
  });
  return (
    <group ref={group}>
      <Torus args={[radius, 0.005, 12, 96]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </Torus>
      <Float speed={2} floatIntensity={0.5}>
        <mesh position={[radius, yOffset, 0]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.2}
          />
        </mesh>
      </Float>
      <mesh position={[radius, yOffset, 0]} visible={false}>
        <boxGeometry args={[0.01, 0.01, 0.01]} />
      </mesh>
      <group position={[radius, yOffset + 0.3, 0]}>
        {/* label is rendered via DOM overlay in parent for crispness */}
      </group>
      {/* eslint-disable-next-line @typescript-eslint/no-unused-expressions */}
      {label /* used by parent legend */}
    </group>
  );
}

export function CoreScene() {
  return (
    <div className="relative h-full w-full">
      <Canvas camera={{ position: [0, 1.5, 4.5], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 4, 4]} intensity={1.2} color="#7CF6FF" />
        <pointLight position={[-4, -2, 2]} intensity={0.8} color="#C77DFF" />
        <Core />
        <Orbiter radius={1.6} speed={0.6} color="#7CF6FF" label={interests[0]} />
        <Orbiter
          radius={2.1}
          speed={-0.4}
          color="#A6FFB8"
          yOffset={0.3}
          label={interests[1]}
        />
        <Orbiter
          radius={2.5}
          speed={0.3}
          color="#FFD479"
          yOffset={-0.2}
          label={interests[2]}
        />
        <Orbiter
          radius={3}
          speed={-0.25}
          color="#C77DFF"
          yOffset={0.1}
          label={interests[3]}
        />
      </Canvas>
    </div>
  );
}
