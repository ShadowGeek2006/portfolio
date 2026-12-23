"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Edges,
  Environment,
  Lightformer,
  Line,
  OrbitControls,
  PerformanceMonitor,
} from "@react-three/drei";
import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type Theme = "dark" | "light";
type Point = [number, number, number];

const CLOUD_POSITION: Point = [0, 2.72, 0];
const NODE_POSITIONS: Point[] = [
  [-2.15, 0.3, 0.15],
  [-1.35, 1.65, 0.35],
  [0.45, 1.95, -0.35],
  [2.05, 0.85, 0.25],
  [1.9, -1.05, -0.25],
  [0.25, -2.05, 0.35],
  [-1.65, -1.4, -0.3],
  [0.15, 0.05, 2.25],
];

function ParticleField({ color }: { color: string }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(96 * 3);
    for (let i = 0; i < 96; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 96);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 3.25 + ((i * 37) % 100) / 145;
      values[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      values[i * 3 + 1] = radius * Math.cos(phi);
      values[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return values;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.018;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}

function SignalPackets({ online, color }: { online: boolean; color: string }) {
  const packets = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    packets.current.forEach((packet, index) => {
      if (!packet) return;
      const from = NODE_POSITIONS[index];
      const to = online
        ? CLOUD_POSITION
        : NODE_POSITIONS[(index + 1) % NODE_POSITIONS.length];
      const t = (clock.elapsedTime * (online ? 0.28 : 0.42) + index * 0.137) % 1;
      packet.position.set(
        THREE.MathUtils.lerp(from[0], to[0], t),
        THREE.MathUtils.lerp(from[1], to[1], t),
        THREE.MathUtils.lerp(from[2], to[2], t)
      );
      const pulse = 0.75 + Math.sin(t * Math.PI) * 0.65;
      packet.scale.setScalar(pulse);
    });
  });

  return (
    <group>
      {NODE_POSITIONS.map((_, index) => (
        <mesh
          key={index}
          ref={(mesh) => {
            packets.current[index] = mesh;
          }}
        >
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Network({ online, accent, muted }: { online: boolean; accent: string; muted: string }) {
  const cloud = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!cloud.current) return;
    const target = online ? 1 : 0.28;
    const next = THREE.MathUtils.damp(cloud.current.scale.x, target, 5, delta);
    cloud.current.scale.setScalar(next);
    cloud.current.rotation.y += delta * (online ? 0.35 : 0.08);
  });

  return (
    <group>
      {NODE_POSITIONS.map((position, index) => {
        const next = NODE_POSITIONS[(index + 1) % NODE_POSITIONS.length];
        return (
          <group key={index}>
            <Line
              points={[position, CLOUD_POSITION]}
              color={accent}
              lineWidth={0.55}
              transparent
              opacity={online ? 0.2 : 0.018}
              depthWrite={false}
            />
            <Line
              points={[position, next]}
              color={online ? muted : accent}
              lineWidth={online ? 0.45 : 0.9}
              transparent
              opacity={online ? 0.07 : 0.48}
              depthWrite={false}
            />
            <mesh position={position}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial
                color={online ? muted : accent}
                emissive={accent}
                emissiveIntensity={online ? 0.05 : 0.8}
                roughness={0.28}
                metalness={0.35}
              />
            </mesh>
            <mesh position={position} scale={online ? 1 : 1.9}>
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshBasicMaterial
                color={accent}
                transparent
                opacity={online ? 0 : 0.1}
                depthWrite={false}
              />
            </mesh>
          </group>
        );
      })}

      <group ref={cloud} position={CLOUD_POSITION}>
        <mesh rotation={[0.3, 0.4, 0]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshPhysicalMaterial
            color={muted}
            metalness={0.85}
            roughness={0.2}
            transparent
            opacity={online ? 0.95 : 0.22}
          />
          <Edges color={accent} opacity={online ? 0.8 : 0.15} transparent />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.36, 0.008, 6, 64]} />
          <meshBasicMaterial
            color={accent}
            transparent
            opacity={online ? 0.7 : 0.08}
            toneMapped={false}
          />
        </mesh>
      </group>

      <SignalPackets online={online} color={accent} />
    </group>
  );
}

function ResilienceCore({
  online,
  theme,
  accentOverride,
}: {
  online: boolean;
  theme: Theme;
  accentOverride?: string;
}) {
  const knot = useRef<THREE.Mesh>(null);
  const heart = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const knotMaterial = useRef<THREE.MeshPhysicalMaterial>(null);
  const accent = accentOverride || (theme === "light" ? "#6d28d9" : "#c2a4ff");
  const chrome = theme === "light" ? "#8e9aa8" : "#d7d0e2";
  const muted = theme === "light" ? "#5b6275" : "#9c91ae";

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;
    if (knot.current) {
      knot.current.rotation.x += delta * (online ? 0.1 : 0.18);
      knot.current.rotation.y += delta * (online ? 0.16 : 0.28);
      knot.current.position.y = Math.sin(time * 0.7) * 0.075;
    }
    if (heart.current) {
      heart.current.rotation.x -= delta * 0.22;
      heart.current.rotation.y += delta * 0.34;
      const target = online ? 0.82 : 1 + Math.sin(time * 2.2) * 0.07;
      const scale = THREE.MathUtils.damp(heart.current.scale.x, target, 4, delta);
      heart.current.scale.setScalar(scale);
    }
    if (rings.current) {
      rings.current.rotation.y += delta * (online ? 0.045 : 0.11);
      rings.current.rotation.z = Math.sin(time * 0.22) * 0.08;
    }
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.025;
      shell.current.rotation.x += delta * 0.012;
    }
    if (knotMaterial.current) {
      knotMaterial.current.emissiveIntensity = THREE.MathUtils.damp(
        knotMaterial.current.emissiveIntensity,
        online ? 0.015 : 0.16,
        4,
        delta
      );
    }
  });

  return (
    <group>
      <ParticleField color={muted} />

      <group ref={shell} scale={1.86}>
        <mesh>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color={muted}
            wireframe
            transparent
            opacity={theme === "light" ? 0.1 : 0.065}
            depthWrite={false}
          />
        </mesh>
      </group>

      <mesh ref={knot} rotation={[0.65, 0.1, -0.35]}>
        <torusKnotGeometry args={[1.03, 0.31, 144, 24, 2, 3]} />
        <meshPhysicalMaterial
          ref={knotMaterial}
          color={chrome}
          emissive={accent}
          emissiveIntensity={0.015}
          metalness={0.96}
          roughness={0.17}
          clearcoat={1}
          clearcoatRoughness={0.12}
          envMapIntensity={1.5}
        />
      </mesh>

      <mesh ref={heart} scale={0.82}>
        <icosahedronGeometry args={[0.64, 2]} />
        <meshPhysicalMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={online ? 0.28 : 0.85}
          roughness={0.26}
          metalness={0.35}
          transparent
          opacity={0.88}
        />
        <Edges color={theme === "light" ? "#4c1d95" : "#eadcff"} opacity={0.35} transparent />
      </mesh>

      <group ref={rings}>
        {[2.12, 2.42, 2.7].map((radius, index) => (
          <mesh
            key={radius}
            rotation={[
              Math.PI / 2 + index * 0.48,
              index * 0.62,
              index * 0.85,
            ]}
          >
            <torusGeometry args={[radius, index === 1 ? 0.012 : 0.006, 6, 144]} />
            <meshBasicMaterial
              color={index === 1 ? accent : muted}
              transparent
              opacity={index === 1 ? (online ? 0.34 : 0.62) : 0.16}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>

      <Network online={online} accent={accent} muted={muted} />
    </group>
  );
}

export function ResilienceScene({
  online,
  theme,
  active,
  accentHex,
}: {
  online: boolean;
  theme: Theme;
  active: boolean;
  accentHex?: string;
}) {
  const [dpr, setDpr] = useState(1.35);
  const sceneAccent = accentHex || (theme === "light" ? "#6d28d9" : "#c2a4ff");

  return (
    <Canvas
      className="resilience-canvas"
      camera={{ position: [0, 0.05, 9], fov: 38, near: 0.1, far: 60 }}
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <PerformanceMonitor
        onIncline={() => setDpr(1.75)}
        onDecline={() => setDpr(1)}
        flipflops={3}
        onFallback={() => setDpr(1)}
      />
      <Suspense fallback={null}>
        <ambientLight intensity={theme === "light" ? 0.65 : 0.32} />
        <directionalLight position={[4, 5, 5]} intensity={2.4} color="#ffffff" />
        <pointLight
          position={[-4, -2, 3]}
          intensity={online ? 6 : 14}
          color={sceneAccent}
        />
        <Environment key={theme} resolution={128} frames={1}>
          <Lightformer
            form="ring"
            intensity={4}
            color="#ffffff"
            scale={3}
            position={[0, 4, -2]}
          />
          <Lightformer
            form="rect"
            intensity={3}
            color={theme === "light" ? "#e4dcf7" : "#cab8f0"}
            scale={[4, 1, 1]}
            position={[-4, 1, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.8}
            color={sceneAccent}
            scale={[3, 0.5, 1]}
            position={[4, -1, 1]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </Environment>
        <ResilienceCore online={online} theme={theme} accentOverride={sceneAccent} />
        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.42}
          rotateSpeed={0.5}
          minPolarAngle={Math.PI / 2 - 0.55}
          maxPolarAngle={Math.PI / 2 + 0.55}
        />
      </Suspense>
    </Canvas>
  );
}
