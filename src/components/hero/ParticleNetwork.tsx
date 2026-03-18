"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

type Dot = [number, number, number];

function seededValue(index: number, salt: number) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function NetworkPoints() {
  const pointsRef = useRef<THREE.Points>(null);
  const particles = useMemo<Dot[]>(() => {
    return Array.from({ length: 95 }, (_, index) => [
      (seededValue(index, 1) - 0.5) * 8,
      (seededValue(index, 2) - 0.5) * 4,
      (seededValue(index, 3) - 0.5) * 8,
    ]);
  }, []);
  const particlePositions = useMemo(
    () => new Float32Array(particles.flat()),
    [particles],
  );

  const lines = useMemo(() => {
    const result: Dot[][] = [];
    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const dx = particles[i][0] - particles[j][0];
        const dy = particles[i][1] - particles[j][1];
        const dz = particles[i][2] - particles[j][2];
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (distance < 1.2 && result.length < 160) {
          result.push([particles[i], particles[j]]);
        }
      }
    }
    return result;
  }, [particles]);

  useFrame((_, delta) => {
    if (!pointsRef.current) {
      return;
    }
    pointsRef.current.rotation.y += delta * 0.05;
    pointsRef.current.rotation.x += delta * 0.02;
  });

  return (
    <group>
      <Points ref={pointsRef} positions={particlePositions} stride={3}>
        <PointMaterial
          transparent
          color="#00e5ff"
          size={0.05}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
      {lines.map((line, idx) => (
        <Line
          key={`${line[0][0]}-${line[1][1]}-${idx}`}
          points={line}
          color={idx % 3 === 0 ? "#a855f7" : "#00e5ff"}
          lineWidth={0.7}
          transparent
          opacity={0.35}
        />
      ))}
    </group>
  );
}

export function ParticleNetwork() {
  return (
    <Canvas camera={{ position: [0, 0.7, 4.7], fov: 50 }}>
      <color attach="background" args={["#0a0a0f"]} />
      <ambientLight intensity={0.7} />
      <pointLight position={[2, 3, 2]} color="#00e5ff" intensity={10} />
      <pointLight position={[-2, -1, -3]} color="#a855f7" intensity={7} />
      <NetworkPoints />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.2} />
    </Canvas>
  );
}
