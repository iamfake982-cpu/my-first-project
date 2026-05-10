'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';

function GlobeMesh() {
  const ref = useRef<THREE.Group>(null!);
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.15;
  });

  const dotsGeo = useMemo(() => {
    const count = 900;
    const pos: number[] = [];
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const r = 1.2;
      pos.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, []);

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[1.18, 48, 48]} />
        <meshBasicMaterial
          color="#00162a"
          transparent
          opacity={0.4}
          depthWrite={false}
        />
      </mesh>
      <points geometry={dotsGeo}>
        <pointsMaterial
          color="#00e5ff"
          size={0.02}
          sizeAttenuation
          transparent
          opacity={0.9}
        />
      </points>
      <mesh>
        <sphereGeometry args={[1.3, 48, 48]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

export default function Globe() {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 3.2], fov: 45 }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 2, 3]} intensity={1.2} color="#00e5ff" />
      <Suspense fallback={null}>
        <GlobeMesh />
      </Suspense>
    </Canvas>
  );
}
