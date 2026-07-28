"use client";

import { useMemo } from "react";
import * as THREE from "three";

export function ChessKnight() {
  const neckGeometry = useMemo(() => {
    const profile = new THREE.Shape();
    profile.moveTo(-0.38, 0);
    profile.bezierCurveTo(-0.32, 0.72, -0.2, 1.38, 0.18, 1.92);
    profile.bezierCurveTo(0.34, 2.12, 0.63, 2.2, 0.78, 2.02);
    profile.lineTo(0.66, 1.75);
    profile.lineTo(0.28, 1.58);
    profile.bezierCurveTo(0.12, 1.26, 0.35, 0.62, 0.5, 0.12);
    profile.lineTo(0.28, 0);
    profile.closePath();
    const geometry = new THREE.ExtrudeGeometry(profile, {
      depth: 0.42,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.07,
      bevelThickness: 0.07,
      curveSegments: 8,
    });
    geometry.translate(0, 0, -0.21);
    geometry.computeVertexNormals();
    return geometry;
  }, []);

  return (
    <group scale={0.72} rotation={[0, -0.18, 0]}>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.82, 0.24, 32]} />
        <meshStandardMaterial
          color="#bdb5a4"
          roughness={0.48}
          metalness={0.18}
        />
      </mesh>
      <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.56, 0.7, 0.18, 32]} />
        <meshStandardMaterial
          color="#d1c8b5"
          roughness={0.4}
          metalness={0.16}
        />
      </mesh>
      <mesh
        geometry={neckGeometry}
        position={[-0.02, 0.4, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#c8c0ae"
          roughness={0.42}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[0.3, 2.5, -0.13]} rotation={[0.08, 0, -0.12]} castShadow>
        <coneGeometry args={[0.12, 0.42, 12]} />
        <meshStandardMaterial color="#b7ae9d" roughness={0.5} />
      </mesh>
      <mesh position={[0.55, 2.46, 0.13]} rotation={[-0.08, 0, -0.02]} castShadow>
        <coneGeometry args={[0.1, 0.35, 12]} />
        <meshStandardMaterial color="#b7ae9d" roughness={0.5} />
      </mesh>
      <mesh position={[0.46, 2.05, -0.28]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial
          color="#6e5227"
          emissive="#6e5227"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh
        position={[0.28, 1.86, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.38, 0.018, 8, 32, Math.PI * 1.35]} />
        <meshStandardMaterial color="#9e783c" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.43, 0]}>
        <torusGeometry args={[0.48, 0.025, 8, 36]} />
        <meshStandardMaterial color="#96713a" metalness={0.75} roughness={0.3} />
      </mesh>
    </group>
  );
}
