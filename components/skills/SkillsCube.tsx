"use client";

import { Line } from "@react-three/drei";
import {
  useFrame,
  type ThreeEvent,
} from "@react-three/fiber";
import {
  useEffect,
  useMemo,
  useRef,
} from "react";
import * as THREE from "three";
import {
  getSkillById,
  SKILL_DOMAINS,
  type Skill,
  type SkillDomain,
  type SkillDomainId,
} from "@/data/skills";

const FACE_LAYOUT: Record<
  SkillDomainId,
  {
    position: [number, number, number];
    rotation: [number, number, number];
  }
> = {
  "ai-engineering": {
    position: [0, 0, 1.46],
    rotation: [0, 0, 0],
  },
  "machine-learning": {
    position: [1.46, 0, 0],
    rotation: [0, Math.PI / 2, 0],
  },
  backend: {
    position: [-1.46, 0, 0],
    rotation: [0, -Math.PI / 2, 0],
  },
  frontend: {
    position: [0, 0, -1.46],
    rotation: [0, Math.PI, 0],
  },
  data: {
    position: [0, 1.46, 0],
    rotation: [-Math.PI / 2, 0, 0],
  },
  tools: {
    position: [0, -1.46, 0],
    rotation: [Math.PI / 2, 0, 0],
  },
};

type DomainMaterials = {
  base: THREE.MeshStandardMaterial;
  active: THREE.MeshStandardMaterial;
  dim: THREE.MeshStandardMaterial;
  related: THREE.MeshStandardMaterial;
};

function createDomainMaterials(domain: SkillDomain): DomainMaterials {
  return {
    base: new THREE.MeshStandardMaterial({
      color: domain.accent,
      metalness: 0.78,
      roughness: 0.42,
      emissive: domain.accent,
      emissiveIntensity: 0.035,
    }),
    active: new THREE.MeshStandardMaterial({
      color: domain.secondaryAccent,
      metalness: 0.66,
      roughness: 0.3,
      emissive: domain.accent,
      emissiveIntensity: 0.42,
    }),
    dim: new THREE.MeshStandardMaterial({
      color: "#171b22",
      metalness: 0.84,
      roughness: 0.62,
      transparent: true,
      opacity: 0.44,
    }),
    related: new THREE.MeshStandardMaterial({
      color: domain.secondaryAccent,
      metalness: 0.74,
      roughness: 0.36,
      emissive: domain.accent,
      emissiveIntensity: 0.2,
    }),
  };
}

function CubeModule({
  skill,
  domain,
  index,
  selectedSkill,
  matchingSkillIds,
  activeDomainId,
  materials,
  geometry,
  interactive,
  onHover,
  onSelect,
}: {
  skill: Skill | null;
  domain: SkillDomain;
  index: number;
  selectedSkill: Skill | null;
  matchingSkillIds: Set<string>;
  activeDomainId: SkillDomainId | null;
  materials: DomainMaterials;
  geometry: THREE.BoxGeometry;
  interactive: boolean;
  onHover: (skill: Skill | null) => void;
  onSelect: (skill: Skill) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const x = (index % 3 - 1) * 0.92;
  const y = (1 - Math.floor(index / 3)) * 0.92;
  const isSelected = Boolean(skill && skill.id === selectedSkill?.id);
  const isRelated = Boolean(
    skill && selectedSkill?.relatedSkills.includes(skill.id),
  );
  const matches = Boolean(skill && matchingSkillIds.has(skill.id));
  const domainDimmed = Boolean(
    activeDomainId && activeDomainId !== domain.id,
  );
  const material = isSelected
    ? materials.active
    : isRelated
      ? materials.related
      : domainDimmed || (skill && !matches)
        ? materials.dim
        : materials.base;

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const targetScale = isSelected
      ? 1.08
      : isRelated
        ? 1 + Math.sin(clock.elapsedTime * 2.2 + index) * 0.018
        : 1;
    mesh.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.12,
    );
    mesh.position.z = THREE.MathUtils.lerp(
      mesh.position.z,
      isSelected ? 0.17 : isRelated ? 0.07 : 0,
      0.12,
    );
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (skill && interactive) onSelect(skill);
  };

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      position={[x, y, 0]}
      onClick={skill && interactive ? handleClick : undefined}
      onPointerOver={
        skill && interactive
          ? (event) => {
              event.stopPropagation();
              onHover(skill);
            }
          : undefined
      }
      onPointerOut={
        skill && interactive
          ? (event) => {
              event.stopPropagation();
              onHover(null);
            }
          : undefined
      }
    >
      <lineSegments raycast={() => undefined}>
        <edgesGeometry args={[geometry]} />
        <lineBasicMaterial
          color={isSelected ? "#f0d9a1" : "#272d36"}
          transparent
          opacity={isSelected ? 0.9 : 0.66}
        />
      </lineSegments>
    </mesh>
  );
}

function CubeFace({
  domain,
  selectedSkill,
  matchingSkillIds,
  activeDomainId,
  materials,
  geometry,
  interactive,
  onHover,
  onSelect,
}: {
  domain: SkillDomain;
  selectedSkill: Skill | null;
  matchingSkillIds: Set<string>;
  activeDomainId: SkillDomainId | null;
  materials: DomainMaterials;
  geometry: THREE.BoxGeometry;
  interactive: boolean;
  onHover: (skill: Skill | null) => void;
  onSelect: (skill: Skill) => void;
}) {
  const layout = FACE_LAYOUT[domain.id];
  const faceSkills = domain.cubeSkillIds.map((id) => getSkillById(id));

  return (
    <group position={layout.position} rotation={layout.rotation}>
      {Array.from({ length: 9 }, (_, index) => (
        <CubeModule
          key={`${domain.id}-${index}`}
          skill={faceSkills[index] ?? null}
          domain={domain}
          index={index}
          selectedSkill={selectedSkill}
          matchingSkillIds={matchingSkillIds}
          activeDomainId={activeDomainId}
          materials={materials}
          geometry={geometry}
          interactive={interactive}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

function ConnectionField({ skill }: { skill: Skill | null }) {
  if (!skill) return null;
  const count = Math.min(skill.relatedSkills.length, 5);
  return (
    <group raycast={() => undefined}>
      {Array.from({ length: count }, (_, index) => {
        const angle = (index / Math.max(count, 1)) * Math.PI * 2;
        const point: [number, number, number] = [
          Math.cos(angle) * 1.9,
          Math.sin(angle * 1.4) * 1.3,
          Math.sin(angle) * 1.9,
        ];
        return (
          <Line
            key={`${skill.id}-${index}`}
            points={[[0, 0, 0], point]}
            color="#bd9652"
            lineWidth={0.55}
            transparent
            opacity={0.34}
            raycast={() => undefined}
          />
        );
      })}
    </group>
  );
}

export function SkillsCube({
  rotation,
  activeDomainId,
  selectedSkill,
  matchingSkillIds,
  active,
  reducedMotion,
  interactive,
  onHover,
  onSelect,
}: {
  rotation: [number, number, number];
  activeDomainId: SkillDomainId | null;
  selectedSkill: Skill | null;
  matchingSkillIds: Set<string>;
  active: boolean;
  reducedMotion: boolean;
  interactive: boolean;
  onHover: (skill: Skill | null) => void;
  onSelect: (skill: Skill) => void;
}) {
  const cubeRef = useRef<THREE.Group>(null);
  const autoAngle = useRef(0);
  const geometry = useMemo(
    () => new THREE.BoxGeometry(0.82, 0.82, 0.18, 1, 1, 1),
    [],
  );
  const materials = useMemo(
    () =>
      new Map(
        SKILL_DOMAINS.map((domain) => [
          domain.id,
          createDomainMaterials(domain),
        ]),
      ),
    [],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      materials.forEach((domainMaterials) => {
        Object.values(domainMaterials).forEach((material) =>
          material.dispose(),
        );
      });
    },
    [geometry, materials],
  );

  useFrame((_, delta) => {
    const cube = cubeRef.current;
    if (!cube) return;
    if (active && !activeDomainId && !selectedSkill && !reducedMotion) {
      autoAngle.current += Math.min(delta, 0.04) * 0.08;
    }
    const target = new THREE.Euler(
      rotation[0],
      rotation[1] + autoAngle.current,
      rotation[2],
    );
    const damping = 1 - Math.exp(-delta * 4.6);
    cube.rotation.x = THREE.MathUtils.lerp(
      cube.rotation.x,
      target.x,
      damping,
    );
    cube.rotation.y = THREE.MathUtils.lerp(
      cube.rotation.y,
      target.y,
      damping,
    );
    cube.rotation.z = THREE.MathUtils.lerp(
      cube.rotation.z,
      target.z,
      damping,
    );
  });

  return (
    <group ref={cubeRef} rotation={rotation}>
      <mesh raycast={() => undefined}>
        <boxGeometry args={[2.55, 2.55, 2.55]} />
        <meshStandardMaterial
          color="#090b10"
          metalness={0.88}
          roughness={0.5}
        />
      </mesh>
      <mesh raycast={() => undefined}>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshStandardMaterial
          color="#17140f"
          emissive="#bd9652"
          emissiveIntensity={selectedSkill ? 0.25 : 0.12}
          wireframe
          transparent
          opacity={0.62}
        />
      </mesh>
      <ConnectionField skill={selectedSkill} />
      {SKILL_DOMAINS.map((domain) => {
        const domainMaterials = materials.get(domain.id);
        if (!domainMaterials) return null;
        return (
          <CubeFace
            key={domain.id}
            domain={domain}
            selectedSkill={selectedSkill}
            matchingSkillIds={matchingSkillIds}
            activeDomainId={activeDomainId}
            materials={domainMaterials}
            geometry={geometry}
            interactive={interactive}
            onHover={onHover}
            onSelect={onSelect}
          />
        );
      })}
    </group>
  );
}
