"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

interface BloodDropProps {
  progress: number; // 0-1 overall story progress
  reducedMotion: boolean;
}

// Blood drop fades out around the mid-story (Search/People) and returns
// during Hope/Connection/Campaign/Footer, per the "one drop -> network ->
// drop again" visual metaphor in the brief.
function opacityForProgress(p: number) {
  if (p < 0.32) return 1;
  if (p < 0.45) return 1 - (p - 0.32) / 0.13; // fade out through Search
  if (p < 0.6) return 0;
  if (p < 0.7) return (p - 0.6) / 0.1; // fade back in at Hope
  return 1;
}

export function BloodDrop({ progress, reducedMotion }: BloodDropProps) {
  const group = useRef<THREE.Group>(null);
  const mat = useRef<any>(null);
  const t = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    if (!reducedMotion) {
      t.current += delta;
      group.current.position.y = Math.sin(t.current * 0.6) * 0.18;
      group.current.rotation.y = Math.sin(t.current * 0.3) * 0.15;
    }
    const targetOpacity = opacityForProgress(progress);
    group.current.visible = targetOpacity > 0.01;
    if (mat.current) {
      mat.current.opacity += (targetOpacity - mat.current.opacity) * 0.08;
    }
    // Drop drifts slightly deeper into the scene as the story progresses
    group.current.position.z = -progress * 1.5;
  });

  return (
    <group ref={group}>
      <mesh scale={1.1}>
        <sphereGeometry args={[0.9, 64, 64]} />
        <MeshDistortMaterial
          ref={mat}
          color="#9b1212"
          emissive="#4a0808"
          emissiveIntensity={0.6}
          distort={reducedMotion ? 0.15 : 0.32}
          speed={reducedMotion ? 0.4 : 1.4}
          roughness={0.25}
          metalness={0.1}
          transparent
          opacity={1}
        />
      </mesh>
      <pointLight position={[1, 1.5, 2]} intensity={2.2} color="#e84040" distance={6} />
      <pointLight position={[-1.5, -0.5, -1]} intensity={0.6} color="#c72828" distance={5} />
    </group>
  );
}
