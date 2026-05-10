'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

function Core() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.4;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.4;
  });
  return (
    <Float floatIntensity={1.2} speed={1.4}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.1, 4]} />
        <MeshDistortMaterial
          color="#00e5ff"
          emissive="#a855f7"
          emissiveIntensity={1.4}
          distort={0.55}
          speed={2.4}
          metalness={0.7}
          roughness={0.1}
        />
      </mesh>
    </Float>
  );
}

function Orbits() {
  const g = useRef<THREE.Group>(null!);
  useFrame((s) => {
    if (!g.current) return;
    g.current.rotation.z = s.clock.elapsedTime * 0.2;
    g.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.3) * 0.3;
  });
  return (
    <group ref={g}>
      {[1.7, 2.1, 2.5].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.2, i * 0.3, 0]}>
          <torusGeometry args={[r, 0.01, 16, 128]} />
          <meshBasicMaterial
            color={i === 0 ? '#00e5ff' : i === 1 ? '#a855f7' : '#ec4899'}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function AICore() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 5], fov: 45 }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 4]} intensity={2} color="#00e5ff" />
      <pointLight position={[-3, -2, 4]} intensity={2} color="#ec4899" />
      <Suspense fallback={null}>
        <Core />
        <Orbits />
      </Suspense>
    </Canvas>
  );
}
