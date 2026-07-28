"use client";

import { Line } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { JOURNEY_STAGES } from "@/data/about";
import { ChessKnight } from "./ChessKnight";

interface KnightJourneyProps {
  activeIndex: number;
  active: boolean;
  reducedMotion: boolean;
}

export function KnightJourney({
  activeIndex,
  active,
  reducedMotion,
}: KnightJourneyProps) {
  const knightRef = useRef<THREE.Group>(null);
  const landingRef = useRef<THREE.Mesh>(null);
  const transition = useRef(1);
  const fromPosition = useRef(
    new THREE.Vector3(...JOURNEY_STAGES[0].position),
  );
  const toPosition = useRef(
    new THREE.Vector3(...JOURNEY_STAGES[0].position),
  );
  const facing = useRef(0);
  const { camera, invalidate, size } = useThree();
  const route = useMemo(
    () =>
      JOURNEY_STAGES.map(
        ({ position }) =>
          [position[0], position[1] + 0.08, position[2]] as [
            number,
            number,
            number,
          ],
      ),
    [],
  );

  useEffect(() => {
    if (!knightRef.current) return;
    fromPosition.current.copy(knightRef.current.position);
    toPosition.current.set(...JOURNEY_STAGES[activeIndex].position);
    const direction = toPosition.current.clone().sub(fromPosition.current);
    if (direction.lengthSq() > 0.001) {
      facing.current = Math.atan2(direction.z, direction.x);
    }
    transition.current = reducedMotion ? 1 : 0;
    if (reducedMotion) {
      knightRef.current.position.copy(toPosition.current);
      knightRef.current.rotation.y = -facing.current;
      invalidate();
    }
  }, [activeIndex, invalidate, reducedMotion]);

  useFrame((_, delta) => {
    if (!knightRef.current || !active || reducedMotion) return;
    transition.current = Math.min(transition.current + delta * 0.72, 1);
    const t = transition.current;
    const eased = t * t * (3 - 2 * t);
    knightRef.current.position.lerpVectors(
      fromPosition.current,
      toPosition.current,
      eased,
    );
    knightRef.current.position.y += Math.sin(Math.PI * eased) * 0.72;
    knightRef.current.rotation.y = THREE.MathUtils.lerp(
      knightRef.current.rotation.y,
      -facing.current,
      Math.min(delta * 3.2, 1),
    );

    if (landingRef.current) {
      const landing = Math.max(0, (t - 0.82) / 0.18);
      landingRef.current.scale.setScalar(0.6 + landing * 1.8);
      const material = landingRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = (1 - landing) * 0.42;
      landingRef.current.position.set(
        toPosition.current.x,
        0.13,
        toPosition.current.z,
      );
    }

    const stage = JOURNEY_STAGES[activeIndex];
    const cameraTarget =
      size.width <= 680
        ? new THREE.Vector3(
            stage.position[0] * 0.62,
            5.1,
            stage.position[2] + 9.4,
          )
        : new THREE.Vector3(...stage.cameraPosition);
    camera.position.lerp(cameraTarget, Math.min(delta * 0.38, 1));
    camera.lookAt(
      size.width <= 680 ? stage.position[0] * 0.62 : 0,
      0.5,
      size.width <= 680 ? stage.position[2] : 0,
    );
  });

  return (
    <>
      <Line
        points={route}
        color="#9f793c"
        transparent
        opacity={0.34}
        lineWidth={0.7}
      />
      {route.slice(0, activeIndex + 1).map((point, index) => (
        <mesh
          key={JOURNEY_STAGES[index].coordinate}
          position={[point[0], 0.12, point[2]]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.36, 0.4, 24]} />
          <meshBasicMaterial
            color="#b58a47"
            transparent
            opacity={index === activeIndex ? 0.7 : 0.18}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      <mesh
        ref={landingRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[route[0][0], 0.13, route[0][2]]}
      >
        <ringGeometry args={[0.32, 0.38, 32]} />
        <meshBasicMaterial
          color="#d0aa65"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <group
        ref={knightRef}
        position={JOURNEY_STAGES[0].position}
      >
        <ChessKnight />
      </group>
    </>
  );
}
