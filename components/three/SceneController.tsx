"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BloodDrop } from "./BloodDrop";
import { ParticleField } from "./ParticleField";

interface SceneControllerProps {
  progress: number;
  reducedMotion: boolean;
  particleCount: number;
}

export function SceneController({ progress, reducedMotion, particleCount }: SceneControllerProps) {
  const { camera } = useThree();
  const targetZ = useRef(5);

  useFrame(() => {
    // Subtle camera dolly: pulls back slightly during the Search section's
    // tension, moves in during the Connection climax.
    targetZ.current = 5 - progress * 0.8;
    camera.position.z += (targetZ.current - camera.position.z) * 0.04;
    camera.lookAt(0, 0, -1);
  });

  return (
    <>
      <ambientLight intensity={0.15} color="#2a1212" />
      <BloodDrop progress={progress} reducedMotion={reducedMotion} />
      <ParticleField progress={progress} reducedMotion={reducedMotion} count={particleCount} />
    </>
  );
}
