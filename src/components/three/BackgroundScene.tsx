'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Float,
  Sparkles,
  Stars,
  MeshDistortMaterial,
  Html,
} from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing';
import { KernelSize } from 'postprocessing';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';
import { lerp } from '@/lib/utils';

function CameraRig() {
  const { camera } = useThree();
  const mouse = useStore((s) => s.mouse);
  useFrame(() => {
    const scrollY =
      typeof window !== 'undefined'
        ? window.scrollY /
          Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        : 0;
    const targetZ = 8 - scrollY * 3;
    const targetY = scrollY * -1.2;
    camera.position.x = lerp(camera.position.x, mouse.x * 1.4, 0.05);
    camera.position.y = lerp(camera.position.y, targetY + mouse.y * 0.8, 0.05);
    camera.position.z = lerp(camera.position.z, targetZ, 0.06);
    camera.lookAt(0, scrollY * -0.5, 0);
  });
  return null;
}

function EnergySphere({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.4;
    ref.current.rotation.x = state.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh ref={ref} position={position} castShadow>
        <icosahedronGeometry args={[1.2, 3]} />
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#a855f7"
          emissiveIntensity={1.4}
          distort={0.45}
          speed={2.2}
          metalness={0.8}
          roughness={0.15}
        />
      </mesh>
    </Float>
  );
}

function HolographicCard({
  position,
  rotation,
  color,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y =
      rotation[1] + Math.sin(state.clock.elapsedTime * 0.7) * 0.3;
  });
  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.8}>
      <mesh ref={ref} position={position} rotation={rotation}>
        <planeGeometry args={[2.2, 3, 1, 1]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          transmission={0.9}
          thickness={0.4}
          roughness={0.05}
          transparent
          opacity={0.55}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

function Planet({
  position,
  color,
  size,
  ring,
}: {
  position: [number, number, number];
  color: string;
  size: number;
  ring?: boolean;
}) {
  const group = useRef<THREE.Group>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.clock.elapsedTime * 0.15;
    if (ringRef.current)
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.3;
  });
  return (
    <group ref={group} position={position}>
      <mesh castShadow>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>
      {ring && (
        <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0, 0]}>
          <ringGeometry args={[size * 1.5, size * 2.1, 96]} />
          <meshBasicMaterial
            color="#00e5ff"
            side={THREE.DoubleSide}
            transparent
            opacity={0.45}
          />
        </mesh>
      )}
    </group>
  );
}

function NeuralLines() {
  const ref = useRef<THREE.LineSegments>(null!);
  const geo = useMemo(() => {
    const positions: number[] = [];
    const count = 120;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      pts.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 22,
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 14 - 4
        )
      );
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 3.2) {
          positions.push(pts[i].x, pts[i].y, pts[i].z);
          positions.push(pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(positions, 3)
    );
    return g;
  }, []);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    const mat = ref.current.material as THREE.LineBasicMaterial;
    mat.opacity = 0.25 + Math.sin(state.clock.elapsedTime) * 0.08;
  });
  return (
    <lineSegments ref={ref} geometry={geo}>
      <lineBasicMaterial
        color="#00e5ff"
        transparent
        opacity={0.25}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

function TorusKnot({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.3;
    ref.current.rotation.y = state.clock.elapsedTime * 0.5;
  });
  return (
    <Float speed={0.6} floatIntensity={0.6}>
      <mesh ref={ref} position={position}>
        <torusKnotGeometry args={[0.9, 0.28, 160, 20]} />
        <meshStandardMaterial
          color="#ec4899"
          emissive="#ec4899"
          emissiveIntensity={0.8}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>
    </Float>
  );
}

function SceneContents() {
  const quality = useStore((s) => s.quality);
  const isHigh = quality === 'high';
  return (
    <>
      <fog attach="fog" args={['#030014', 8, 28]} />
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[5, 6, 5]}
        intensity={1.2}
        color="#00e5ff"
        castShadow={isHigh}
      />
      <pointLight position={[-6, -2, 4]} intensity={2} color="#a855f7" />
      <pointLight position={[4, -3, -2]} intensity={1.8} color="#ec4899" />

      <Stars
        radius={60}
        depth={40}
        count={isHigh ? 3500 : 1200}
        factor={3}
        saturation={0.8}
        fade
        speed={0.5}
      />
      <Sparkles
        count={isHigh ? 180 : 60}
        scale={[18, 10, 10]}
        size={4}
        speed={0.4}
        color="#00e5ff"
      />

      <EnergySphere position={[-3.2, 1.4, -1]} />
      <Planet position={[3.5, 0.8, -3]} color="#a855f7" size={1.1} ring />
      <Planet position={[-5.5, -2.2, -6]} color="#00e5ff" size={0.55} />
      <Planet position={[5.2, -2.5, -9]} color="#ec4899" size={0.8} />
      <TorusKnot position={[2.6, 2.2, 1.2]} />
      <HolographicCard
        position={[-2.8, -1.6, 1.4]}
        rotation={[0, 0.3, -0.1]}
        color="#00e5ff"
      />
      <HolographicCard
        position={[3.3, -1.4, 0.8]}
        rotation={[0, -0.4, 0.1]}
        color="#a855f7"
      />
      {isHigh && <NeuralLines />}

      {isHigh && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={1.1}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.9}
            kernelSize={KernelSize.LARGE}
            mipmapBlur
          />
          <ChromaticAberration
            offset={new THREE.Vector2(0.0012, 0.0012)}
            radialModulation={false}
            modulationOffset={0}
          />
          <Vignette eskil={false} offset={0.2} darkness={0.85} />
        </EffectComposer>
      )}
    </>
  );
}

function Fallback() {
  return (
    <Html center>
      <div className="rounded-lg border border-white/10 bg-black/40 px-4 py-2 font-mono text-xs text-neon-blue">
        booting scene…
      </div>
    </Html>
  );
}

export default function BackgroundScene() {
  const quality = useStore((s) => s.quality);
  return (
    <Canvas
      className="!fixed inset-0 !z-0"
      dpr={quality === 'high' ? [1, 1.75] : [1, 1]}
      gl={{
        antialias: quality === 'high',
        alpha: true,
        powerPreference: 'high-performance',
      }}
      camera={{ position: [0, 0, 8], fov: 55 }}
      shadows={quality === 'high'}
    >
      <color attach="background" args={['#030014']} />
      <CameraRig />
      <Suspense fallback={<Fallback />}>
        <SceneContents />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
