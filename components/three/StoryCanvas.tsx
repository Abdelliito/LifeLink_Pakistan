"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { SceneController } from "./SceneController";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function StoryCanvas({ progress }: { progress: number }) {
  const reducedMotion = useReducedMotion();
  const [particleCount, setParticleCount] = useState(60);
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5]);

  useEffect(() => {
    // Scale particle count and pixel ratio down for smaller / lower-power
    // devices so the scene stays smooth on mobile.
    const isNarrow = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency ?? 4;
    const lowPower = isNarrow || cores <= 4;

    setParticleCount(reducedMotion ? 24 : lowPower ? 40 : 90);
    setDpr(lowPower ? [1, 1] : [1, 1.5]);
  }, [reducedMotion]);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
      style={{ contain: "strict" }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={dpr}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <SceneController progress={progress} reducedMotion={reducedMotion} particleCount={particleCount} />
      </Canvas>
    </div>
  );
}
