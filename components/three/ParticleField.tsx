"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  progress: number; // 0-1 overall story progress
  reducedMotion: boolean;
  count: number; // pre-scaled for device capability
}

// Story phases, mapped to overall scroll progress across 12 sections:
//   0.00 - 0.20  hero / question        -> particles nearly invisible
//   0.20 - 0.40  reality / story        -> particles fade in, sparse, calm
//   0.40 - 0.55  search                 -> agitated motion, no connections
//   0.55 - 0.80  people / hope / myths  -> connections begin forming
//   0.80 - 1.00  connection / campaign / form / footer -> fully networked, brightest
export function ParticleField({ progress, reducedMotion, count }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const lineRef = useRef<THREE.LineSegments>(null);
  const t = useRef(0);

  const basePositions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.2 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      arr[i * 3 + 2] = r * Math.cos(phi) - 1.5;
    }
    return arr;
  }, [count]);

  const drift = useMemo(
    () => Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() })),
    [count]
  );

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(basePositions.slice(), 3));
    return geo;
  }, [basePositions]);

  const lineGeometry = useMemo(() => new THREE.BufferGeometry(), []);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    if (!reducedMotion) t.current += delta;

    const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const agitation = progress > 0.4 && progress < 0.55 ? 2.2 : 1;
    const opacityTarget =
      progress < 0.18 ? 0 : progress < 0.3 ? (progress - 0.18) / 0.12 : Math.min(1, 0.5 + progress * 0.6);

    for (let i = 0; i < count; i++) {
      const d = drift[i];
      const wob = reducedMotion ? 0 : Math.sin(t.current * (0.4 + d.x * 0.6) + i) * 0.12 * agitation;
      posAttr.setX(i, basePositions[i * 3] + wob * d.y);
      posAttr.setY(i, basePositions[i * 3 + 1] + wob * d.z);
      posAttr.setZ(i, basePositions[i * 3 + 2] + wob * 0.5);
    }
    posAttr.needsUpdate = true;

    const mat = pointsRef.current.material as THREE.PointsMaterial;
    mat.opacity += (opacityTarget - mat.opacity) * 0.06;

    // Build connection lines once connection phase begins (progress > 0.55)
    const connectThreshold = progress < 0.55 ? 0 : THREE.MathUtils.lerp(0, 1.4, Math.min(1, (progress - 0.55) / 0.35));
    if (lineRef.current) {
      const linePositions: number[] = [];
      if (connectThreshold > 0) {
        for (let i = 0; i < count; i++) {
          for (let j = i + 1; j < count; j++) {
            const dx = posAttr.getX(i) - posAttr.getX(j);
            const dy = posAttr.getY(i) - posAttr.getY(j);
            const dz = posAttr.getZ(i) - posAttr.getZ(j);
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (dist < connectThreshold) {
              linePositions.push(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
              linePositions.push(posAttr.getX(j), posAttr.getY(j), posAttr.getZ(j));
            }
          }
        }
      }
      lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
      const lineMat = lineRef.current.material as THREE.LineBasicMaterial;
      const lineOpacityTarget = progress < 0.55 ? 0 : Math.min(0.5, (progress - 0.55) * 1.2);
      lineMat.opacity += (lineOpacityTarget - lineMat.opacity) * 0.08;
    }
  });

  return (
    <group>
      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial size={0.045} color="#d94040" transparent opacity={0} sizeAttenuation depthWrite={false} />
      </points>
      <lineSegments ref={lineRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#b01a1a" transparent opacity={0} depthWrite={false} />
      </lineSegments>
    </group>
  );
}
