import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function makeSpherePositions(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    const r = radius * (0.94 + Math.random() * 0.12);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  return positions;
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);

  const sphere = useMemo(() => makeSpherePositions(2200, 2.7), []);
  const dust = useMemo(() => makeSpherePositions(500, 4.2), []);

  useFrame(({ pointer }, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.07;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.y * 0.25,
      0.045
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      pointer.x * -0.1,
      0.045
    );

    if (knot.current) {
      knot.current.rotation.x += delta * 0.24;
      knot.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <group ref={group}>
      {/* particle shell */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[sphere, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#39ff88"
          size={0.015}
          sizeAttenuation
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#4cc9ff"
          size={0.011}
          sizeAttenuation
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* revolving wireframe knot */}
      <mesh ref={knot}>
        <torusKnotGeometry args={[0.92, 0.27, 160, 20]} />
        <meshBasicMaterial color="#4cc9ff" wireframe transparent opacity={0.5} />
      </mesh>

      <mesh scale={1.16} rotation={[0.4, 0.2, 0]}>
        <torusKnotGeometry args={[0.92, 0.27, 90, 10]} />
        <meshBasicMaterial color="#39ff88" wireframe transparent opacity={0.12} />
      </mesh>

      {/* orbit rings */}
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.5, 0.0022, 2, 220]} />
        <meshBasicMaterial color="#b388ff" transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[Math.PI / 1.8, -0.3, 0.3]}>
        <torusGeometry args={[2.95, 0.0015, 2, 200]} />
        <meshBasicMaterial color="#39ff88" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

export default function ParticleField() {
  return (
    <Canvas
      dpr={[1, 1.7]}
      camera={{ position: [0, 0, 6.2], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop="always"
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <Scene />
    </Canvas>
  );
}
