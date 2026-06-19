import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { skillNodes } from "@/lib/portfolio-data";

type Node = {
  pos: [number, number, number];
  label: string;
  color: string;
  group: string;
};

function buildLayout(): Node[] {
  // Three layered columns: input → hidden → output
  const groups = ["lang", "ai", "web", "tool"] as const;
  const byGroup: Record<string, typeof skillNodes[number][]> = {
    lang: [],
    ai: [],
    web: [],
    tool: [],
  };
  skillNodes.forEach((n) => byGroup[n.group].push(n));

  const nodes: Node[] = [];
  const colSpacing = 2.2;
  groups.forEach((g, ci) => {
    const list = byGroup[g];
    const x = (ci - (groups.length - 1) / 2) * colSpacing;
    list.forEach((n, i) => {
      const y = (i - (list.length - 1) / 2) * 1.1;
      nodes.push({
        pos: [x, y, (Math.random() - 0.5) * 0.4],
        label: n.label,
        color: n.color,
        group: g,
      });
    });
  });
  return nodes;
}

function Edges({ nodes }: { nodes: Node[] }) {
  const positions = useMemo(() => {
    const arr: number[] = [];
    const groups = ["lang", "ai", "web", "tool"];
    for (let g = 0; g < groups.length - 1; g++) {
      const a = nodes.filter((n) => n.group === groups[g]);
      const b = nodes.filter((n) => n.group === groups[g + 1]);
      for (const na of a) {
        for (const nb of b) {
          arr.push(...na.pos, ...nb.pos);
        }
      }
    }
    return new Float32Array(arr);
  }, [nodes]);

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#7CF6FF" transparent opacity={0.18} />
    </lineSegments>
  );
}

function NodeMesh({
  node,
  onHover,
}: {
  node: Node;
  onHover: (label: string | null) => void;
}) {
  const ref = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime;
      ref.current.position.y =
        node.pos[1] + Math.sin(t * 1.2 + node.pos[0]) * 0.05;
      const s = hovered ? 1.5 : 1;
      ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.15);
    }
  });
  return (
    <mesh
      ref={ref}
      position={node.pos}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(node.label);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover(null);
        document.body.style.cursor = "auto";
      }}
    >
      <sphereGeometry args={[0.18, 32, 32]} />
      <meshStandardMaterial
        color={node.color}
        emissive={node.color}
        emissiveIntensity={hovered ? 1.6 : 0.8}
      />
      {hovered && (
        <Html
          distanceFactor={8}
          position={[0, 0.35, 0]}
          center
          style={{ pointerEvents: "none" }}
        >
          <div className="font-mono text-[10px] uppercase tracking-wider whitespace-nowrap rounded-md border border-border bg-popover/90 px-2 py-1 text-foreground backdrop-blur">
            {node.label}
          </div>
        </Html>
      )}
    </mesh>
  );
}

function Network({ onHover }: { onHover: (s: string | null) => void }) {
  const group = useRef<THREE.Group>(null!);
  const nodes = useMemo(buildLayout, []);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.08;
  });
  return (
    <group ref={group}>
      <Edges nodes={nodes} />
      {nodes.map((n, i) => (
        <NodeMesh key={i} node={n} onHover={onHover} />
      ))}
    </group>
  );
}

export function NeuralNetScene() {
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <div className="relative h-full w-full">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#7CF6FF" />
        <pointLight position={[-5, -3, 2]} intensity={0.8} color="#C77DFF" />
        <Network onHover={setHovered} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-4 font-mono text-xs text-muted-foreground">
        <span className="text-neon-cyan">›</span> hover any node ·{" "}
        <span className="text-foreground">{hovered ?? "neural.skills[ ]"}</span>
      </div>
    </div>
  );
}
