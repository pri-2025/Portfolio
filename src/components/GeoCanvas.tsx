import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Shape = "icosa" | "torus" | "octa";

function SpinningShape({ shape, color }: { shape: Shape; color: string }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.42;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.28;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.06;
    if (inner.current) inner.current.rotation.z -= delta * 0.22;
  });

  return (
    <group ref={group}>
      <mesh>
        {shape === "icosa" && <icosahedronGeometry args={[1.25, 0]} />}
        {shape === "torus" && <torusKnotGeometry args={[0.85, 0.24, 128, 16]} />}
        {shape === "octa" && <octahedronGeometry args={[1.35, 0]} />}
        <meshBasicMaterial color={color} wireframe transparent opacity={0.55} />
      </mesh>

      <mesh ref={inner}>
        {shape === "icosa" && <icosahedronGeometry args={[1.25, 1]} />}
        {shape === "torus" && <torusKnotGeometry args={[0.85, 0.24, 96, 8]} />}
        {shape === "octa" && <octahedronGeometry args={[1.35, 1]} />}
        <meshBasicMaterial color="#4cc9ff" wireframe transparent opacity={0.14} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.85, 0.003, 2, 160]} />
        <meshBasicMaterial color="#b388ff" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

export default function GeoCanvas({ shape = "icosa", color = "#39ff88" }: { shape?: Shape; color?: string }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.4], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <SpinningShape shape={shape} color={color} />
    </Canvas>
  );
}
