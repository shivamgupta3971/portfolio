import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Sphere, Torus, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

function CoreOrb() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.25;
      ref.current.rotation.x += dt * 0.1;
    }
  });
  return (
    <group>
      <Icosahedron ref={ref} args={[1.1, 1]}>
        <meshStandardMaterial
          color="#7CF6FF"
          emissive="#7CF6FF"
          emissiveIntensity={0.6}
          wireframe
        />
      </Icosahedron>
      <Sphere args={[0.7, 32, 32]}>
        <meshStandardMaterial
          color="#C77DFF"
          emissive="#C77DFF"
          emissiveIntensity={0.9}
          transparent
          opacity={0.55}
        />
      </Sphere>
    </group>
  );
}

function OrbitRing({
  radius,
  tilt,
  color,
  speed,
}: {
  radius: number;
  tilt: [number, number, number];
  color: string;
  speed: number;
}) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed;
  });
  return (
    <group ref={ref} rotation={tilt}>
      <Torus args={[radius, 0.008, 16, 128]}>
        <meshBasicMaterial color={color} transparent opacity={0.65} />
      </Torus>
      <mesh position={[radius, 0, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  );
}

function Particles({ count = 220 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.04;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#7CF6FF"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.4} color="#7CF6FF" />
      <pointLight position={[-5, -3, -2]} intensity={1.2} color="#C77DFF" />
      <Stars radius={40} depth={30} count={1500} factor={2} fade speed={0.5} />
      <Particles />
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
        <CoreOrb />
      </Float>
      <OrbitRing radius={2} tilt={[1.2, 0.3, 0]} color="#7CF6FF" speed={0.5} />
      <OrbitRing radius={2.6} tilt={[0.4, 1.1, 0]} color="#C77DFF" speed={-0.35} />
      <OrbitRing radius={3.2} tilt={[-0.6, 0.2, 0.8]} color="#A6FFB8" speed={0.25} />
    </Canvas>
  );
}
