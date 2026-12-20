"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

function Dust({ count = 600 }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * 14;
    return a;
  }, [count]);
  useFrame((_, d) => { ref.current.rotation.y += d * 0.02; ref.current.position.y = Math.sin(performance.now() / 6000) * 0.2; });
  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial transparent color="#E8D3A6" size={0.035} sizeAttenuation depthWrite={false} opacity={0.8} />
    </Points>
  );
}

function Silk({ x, rot }: { x: number; rot: number }) {
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh position={[x, 0, -2]} rotation={[0.3, rot, 0.1]}>
        <planeGeometry args={[3, 5, 32, 32]} />
        <meshPhysicalMaterial color="#3A2A1E" roughness={0.25} metalness={0.6} clearcoat={1} side={THREE.DoubleSide} transparent opacity={0.55} />
      </mesh>
    </Float>
  );
}

function Rig({ scroll }: { scroll: number }) {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.4 - scroll * 0.5 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene({ scroll = 0 }: { scroll?: number }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: false, powerPreference: "high-performance" }}>
      <ambientLight intensity={0.35} color="#F5EFE3" />
      <pointLight position={[4, 3, 4]} intensity={30} color="#C9A66B" />
      <pointLight position={[-5, -2, 2]} intensity={12} color="#4B5A63" />
      <Silk x={-3} rot={0.5} /><Silk x={3.2} rot={-0.6} />
      <Dust />
      <Rig scroll={scroll} />
    </Canvas>
  );
}
