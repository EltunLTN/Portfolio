"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { PerformanceQuality } from "@/types";

interface HallEnvironmentProps {
  quality: PerformanceQuality;
  active: boolean;
  reducedMotion: boolean;
}

const TILE_COUNT = 80;
const COLUMN_COUNT = 14;

export function HallEnvironment({
  quality,
  active,
  reducedMotion,
}: HallEnvironmentProps) {
  const tilesRef = useRef<THREE.InstancedMesh>(null);
  const columnsRef = useRef<THREE.InstancedMesh>(null);
  const dustRef = useRef<THREE.Points>(null);
  const dustCount = quality === "high" ? 220 : quality === "medium" ? 120 : 56;
  const dustPositions = useMemo(() => {
    const values = new Float32Array(dustCount * 3);
    for (let index = 0; index < dustCount; index += 1) {
      const seed = index * 19.731;
      values[index * 3] = Math.sin(seed) * 7.5;
      values[index * 3 + 1] = 0.5 + ((index * 37) % 100) / 13;
      values[index * 3 + 2] = 4.5 - ((index * 29) % 100) / 5.5;
    }
    return values;
  }, [dustCount]);

  useLayoutEffect(() => {
    const tiles = tilesRef.current;
    const columns = columnsRef.current;
    if (!tiles || !columns) return;
    const matrix = new THREE.Matrix4();
    const color = new THREE.Color();
    let tileIndex = 0;
    for (let rank = 0; rank < 10; rank += 1) {
      for (let file = 0; file < 8; file += 1) {
        const x = (file - 3.5) * 1.1;
        const z = (3.5 - rank) * 1.1;
        const height = 0.14 + ((file * 7 + rank * 3) % 3) * 0.018;
        matrix.makeTranslation(x, height / 2, z);
        tiles.setMatrixAt(tileIndex, matrix);
        color.set((file + rank) % 2 === 0 ? "#161b24" : "#0e131b");
        tiles.setColorAt(tileIndex, color);
        tileIndex += 1;
      }
    }
    tiles.instanceMatrix.needsUpdate = true;
    if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;

    for (let index = 0; index < COLUMN_COUNT / 2; index += 1) {
      const z = 4.5 - index * 2.7;
      matrix.makeTranslation(-5.25, 2.8, z);
      columns.setMatrixAt(index * 2, matrix);
      matrix.makeTranslation(5.25, 2.8, z);
      columns.setMatrixAt(index * 2 + 1, matrix);
    }
    columns.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((_, delta) => {
    if (!active || reducedMotion || !dustRef.current) return;
    dustRef.current.rotation.y += delta * 0.012;
  });

  return (
    <>
      <color attach="background" args={["#070a10"]} />
      <fog attach="fog" args={["#080c13", 9, 26]} />
      <hemisphereLight args={["#283750", "#090a0d", 0.85]} />
      <directionalLight
        position={[-2, 8, 5]}
        color="#d7c6a2"
        intensity={2.1}
        castShadow={quality === "high"}
        shadow-mapSize-width={quality === "high" ? 1024 : 512}
        shadow-mapSize-height={quality === "high" ? 1024 : 512}
      />
      <pointLight
        position={[3.8, 2.2, -4]}
        color="#a97834"
        intensity={7}
        distance={8}
      />

      <instancedMesh
        ref={tilesRef}
        args={[undefined, undefined, TILE_COUNT]}
        receiveShadow
      >
        <boxGeometry args={[1.04, 0.16, 1.04]} />
        <meshStandardMaterial
          vertexColors
          roughness={0.64}
          metalness={0.18}
        />
      </instancedMesh>
      <gridHelper
        args={[11, 10, "#9b7439", "#333742"]}
        position={[0, 0.095, -0.55]}
      />

      <instancedMesh
        ref={columnsRef}
        args={[undefined, undefined, COLUMN_COUNT]}
        castShadow={quality === "high"}
        receiveShadow
      >
        <cylinderGeometry args={[0.42, 0.58, 5.6, 14]} />
        <meshStandardMaterial
          color="#171c25"
          roughness={0.72}
          metalness={0.12}
        />
      </instancedMesh>

      {Array.from({ length: 7 }, (_, index) => {
        const z = 4.5 - index * 2.7;
        return (
          <group key={z} position={[0, 5.3, z]}>
            <mesh position={[-3.9, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[1.35, 0.24, 8, 28, Math.PI]} />
              <meshStandardMaterial
                color="#1b2029"
                roughness={0.68}
                metalness={0.16}
              />
            </mesh>
            <mesh position={[3.9, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[1.35, 0.24, 8, 28, Math.PI]} />
              <meshStandardMaterial
                color="#1b2029"
                roughness={0.68}
                metalness={0.16}
              />
            </mesh>
            <mesh position={[0, 1.26, 0]}>
              <boxGeometry args={[8.1, 0.18, 0.22]} />
              <meshStandardMaterial color="#242833" roughness={0.7} />
            </mesh>
          </group>
        );
      })}

      <mesh position={[0, 3.6, -7.9]} rotation={[0, 0, 0]}>
        <torusGeometry args={[2.3, 0.035, 8, 96]} />
        <meshBasicMaterial color="#82612f" transparent opacity={0.36} />
      </mesh>
      <mesh position={[0, 3.6, -8]}>
        <circleGeometry args={[1.55, 48]} />
        <meshBasicMaterial color="#b58b48" transparent opacity={0.055} />
      </mesh>
      <points ref={dustRef} frustumCulled>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#c7b186"
          size={quality === "low" ? 0.018 : 0.024}
          transparent
          opacity={0.24}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </>
  );
}
