"use client";

import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";

export function ProjectBoard() {
  const tilesRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const tiles = tilesRef.current;
    if (!tiles) return;
    const matrix = new THREE.Matrix4();
    const color = new THREE.Color();
    let index = 0;
    for (let rank = 0; rank < 8; rank += 1) {
      for (let file = 0; file < 8; file += 1) {
        const height = 0.14 + ((rank * 5 + file * 3) % 3) * 0.016;
        matrix.makeTranslation(
          (file - 3.5) * 1.1,
          height / 2,
          (3.5 - rank) * 1.1,
        );
        tiles.setMatrixAt(index, matrix);
        color.set((rank + file) % 2 ? "#0d1219" : "#171c24");
        tiles.setColorAt(index, color);
        index += 1;
      }
    }
    tiles.instanceMatrix.needsUpdate = true;
    if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;
  }, []);

  return (
    <>
      <instancedMesh
        ref={tilesRef}
        args={[undefined, undefined, 64]}
        receiveShadow
      >
        <boxGeometry args={[1.045, 0.16, 1.045]} />
        <meshStandardMaterial
          vertexColors
          roughness={0.56}
          metalness={0.22}
        />
      </instancedMesh>
      <gridHelper
        args={[8.8, 8, "#9a7338", "#2b303a"]}
        position={[0, 0.095, 0]}
      />
    </>
  );
}
