"use client";

import { ChessKnight } from "@/components/about/ChessKnight";
import type { ProjectPiece } from "@/data/projects";

interface ProjectPieceModelProps {
  piece: ProjectPiece;
  opacity: number;
  selected: boolean;
}

const material = (opacity: number, selected: boolean) => ({
  color: selected ? "#d2cab7" : "#aaa393",
  roughness: 0.42,
  metalness: 0.24,
  transparent: true,
  opacity,
});

function Pawn({ opacity, selected }: Omit<ProjectPieceModelProps, "piece">) {
  return (
    <group scale={0.72}>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.48, 0.58, 0.24, 24]} />
        <meshStandardMaterial {...material(opacity, selected)} />
      </mesh>
      <mesh position={[0, 0.54, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.43, 0.65, 24]} />
        <meshStandardMaterial {...material(opacity, selected)} />
      </mesh>
      <mesh position={[0, 1.02, 0]} castShadow>
        <sphereGeometry args={[0.3, 20, 16]} />
        <meshStandardMaterial {...material(opacity, selected)} />
      </mesh>
    </group>
  );
}

export function ProjectPieceModel({
  piece,
  opacity,
  selected,
}: ProjectPieceModelProps) {
  const common = material(opacity, selected);

  if (piece === "pawn") {
    return (
      <group>
        <group position={[-2.2, 0, 0.08]}>
          <Pawn opacity={opacity} selected={selected} />
        </group>
        <group>
          <Pawn opacity={opacity} selected={selected} />
        </group>
        <group position={[2.2, 0, 0.08]}>
          <Pawn opacity={opacity} selected={selected} />
        </group>
      </group>
    );
  }

  if (piece === "knight") {
    return (
      <group scale={0.64} position={[0, -0.04, 0]}>
        <ChessKnight />
      </group>
    );
  }

  return (
    <group>
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.64, 0.75, 0.28, 28]} />
        <meshStandardMaterial {...common} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.62, 0.2, 28]} />
        <meshStandardMaterial {...common} />
      </mesh>

      {piece === "rook" ? (
        <>
          <mesh position={[0, 1.08, 0]} castShadow>
            <cylinderGeometry args={[0.47, 0.58, 1.25, 12]} />
            <meshStandardMaterial {...common} />
          </mesh>
          <mesh position={[0, 1.78, 0]} castShadow>
            <cylinderGeometry args={[0.62, 0.48, 0.25, 12]} />
            <meshStandardMaterial {...common} />
          </mesh>
          {Array.from({ length: 6 }, (_, index) => {
            const angle = (index / 6) * Math.PI * 2;
            return (
              <mesh
                key={angle}
                position={[
                  Math.cos(angle) * 0.46,
                  2.02,
                  Math.sin(angle) * 0.46,
                ]}
                rotation={[0, -angle, 0]}
                castShadow
              >
                <boxGeometry args={[0.22, 0.35, 0.26]} />
                <meshStandardMaterial {...common} />
              </mesh>
            );
          })}
        </>
      ) : null}

      {piece === "bishop" ? (
        <>
          <mesh position={[0, 1.02, 0]} castShadow>
            <cylinderGeometry args={[0.28, 0.52, 1.18, 24]} />
            <meshStandardMaterial {...common} />
          </mesh>
          <mesh position={[0, 1.78, 0]} castShadow>
            <sphereGeometry args={[0.42, 24, 18]} />
            <meshStandardMaterial {...common} />
          </mesh>
          <mesh
            position={[0.07, 1.8, 0.34]}
            rotation={[0, 0, -0.55]}
          >
            <boxGeometry args={[0.045, 0.64, 0.04]} />
            <meshStandardMaterial
              color="#b88c47"
              emissive="#6d4d23"
              emissiveIntensity={0.35}
              transparent
              opacity={opacity}
            />
          </mesh>
        </>
      ) : null}

      {piece === "queen" ? (
        <>
          <mesh position={[0, 1.02, 0]} castShadow>
            <cylinderGeometry args={[0.3, 0.52, 1.25, 28]} />
            <meshStandardMaterial {...common} />
          </mesh>
          <mesh position={[0, 1.65, 0]} castShadow>
            <torusGeometry args={[0.42, 0.11, 12, 36]} />
            <meshStandardMaterial {...common} />
          </mesh>
          {Array.from({ length: 8 }, (_, index) => {
            const angle = (index / 8) * Math.PI * 2;
            return (
              <mesh
                key={angle}
                position={[
                  Math.cos(angle) * 0.38,
                  1.93,
                  Math.sin(angle) * 0.38,
                ]}
                rotation={[0, 0, -Math.cos(angle) * 0.22]}
                castShadow
              >
                <coneGeometry args={[0.11, 0.48, 10]} />
                <meshStandardMaterial {...common} />
              </mesh>
            );
          })}
          <mesh position={[0, 2.12, 0]}>
            <sphereGeometry args={[0.16, 18, 14]} />
            <meshStandardMaterial
              color="#b99353"
              metalness={0.7}
              roughness={0.25}
              transparent
              opacity={opacity}
            />
          </mesh>
        </>
      ) : null}

      {piece === "king" ? (
        <>
          <mesh position={[0, 1.08, 0]} castShadow>
            <cylinderGeometry args={[0.34, 0.56, 1.34, 28]} />
            <meshStandardMaterial {...common} />
          </mesh>
          <mesh position={[0, 1.78, 0]} castShadow>
            <cylinderGeometry args={[0.52, 0.34, 0.28, 6]} />
            <meshStandardMaterial {...common} />
          </mesh>
          <mesh position={[0, 2.07, 0]} castShadow>
            <octahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial {...common} />
          </mesh>
          <mesh position={[0, 1.18, 0.35]}>
            <boxGeometry args={[0.035, 1.55, 0.035]} />
            <meshStandardMaterial
              color="#b58a46"
              emissive="#6d4d23"
              emissiveIntensity={0.3}
              transparent
              opacity={opacity}
            />
          </mesh>
        </>
      ) : null}
    </group>
  );
}
