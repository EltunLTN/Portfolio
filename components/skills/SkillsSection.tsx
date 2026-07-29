"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  getDomainById,
  getSkillById,
  SKILL_DOMAINS,
  SKILLS_INTRO,
  type Skill,
  type SkillDomainId,
} from "@/data/skills";
import { useSkillSystem } from "@/hooks/useSkillSystem";
import { useSectionActivation } from "@/hooks/useSectionActivation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useAudio } from "@/components/audio/AudioProvider";
import { WebGLErrorBoundary } from "@/components/hero/WebGLErrorBoundary";
import { PhilosophyTransition } from "./PhilosophyTransition";
import { SkillDetailPanel } from "./SkillDetailPanel";
import { SkillDirectory } from "./SkillDirectory";
import { SkillDomainPanel } from "./SkillDomainPanel";
import { SkillsFallback } from "./SkillsFallback";
import { SkillsIntroduction } from "./SkillsIntroduction";
import { SkillsSearch } from "./SkillsSearch";
import { SkillWorkflows } from "./SkillWorkflows";

const INITIAL_ROTATION: [number, number, number] = [0.42, -0.64, 0.08];

const SkillsCanvas = dynamic(() => import("./SkillsCanvas"), {
  ssr: false,
  loading: () => (
    <div className="skills-canvas-loading" aria-hidden="true">
      {Array.from({ length: 9 }, (_, index) => (
        <i key={index} />
      ))}
    </div>
  ),
});

type DragState = {
  pointerId: number;
  x: number;
  y: number;
  rotation: [number, number, number];
  moved: boolean;
};

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cubeStageRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<DragState | null>(null);
  const [rotation, setRotation] =
    useState<[number, number, number]>(INITIAL_ROTATION);
  const [dragging, setDragging] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);
  const [announcement, setAnnouncement] = useState(
    "The capability cube is ready for exploration.",
  );
  const {
    activeDomain,
    activeDomainId,
    selectedSkill,
    selectedSkillId,
    filter,
    query,
    matchingSkills,
    matchingSkillIds,
    setFilter,
    setQuery,
    focusDomain,
    selectSkill,
    returnToDomain,
    returnToCube,
    navigateSkill,
    resetSystem,
  } = useSkillSystem();
  const { shouldMount, renderState } = useSectionActivation(sectionRef);
  const reducedMotion = useReducedMotion();
  const webglAvailable = useWebGLSupport();
  const { playCue } = useAudio();
  const canvasActive =
    renderState === "active" || renderState === "preparing";

  const focusSkillDomain = useCallback(
    (id: SkillDomainId) => {
      const domain = getDomainById(id);
      if (!domain) return;
      focusDomain(id);
      setRotation(domain.cubeRotation);
      setAnnouncement(`${domain.title} face focused.`);
      playCue("cubeFocus");
    },
    [focusDomain, playCue],
  );

  const inspectSkill = useCallback(
    (id: string) => {
      const skill = getSkillById(id);
      const domain = getDomainById(skill?.domain);
      if (!skill || !domain) return;
      selectSkill(skill.id);
      setRotation(domain.cubeRotation);
      setAnnouncement(
        `${skill.name} selected. ${skill.experienceLabel}.`,
      );
      playCue("skillSelect");
    },
    [playCue, selectSkill],
  );

  const returnCube = useCallback(() => {
    returnToCube();
    setRotation(INITIAL_ROTATION);
    setAnnouncement("Returned to the complete capability cube.");
  }, [returnToCube]);

  const resetCube = useCallback(() => {
    resetSystem();
    setRotation(INITIAL_ROTATION);
    setHoveredSkill(null);
    setAnnouncement("Capability system reset.");
    playCue("cubeReset");
  }, [playCue, resetSystem]);

  const handleCubeKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    const quarterTurn = Math.PI / 2;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setRotation(([x, y, z]) => [x, y - quarterTurn, z]);
      setAnnouncement("Cube rotated left.");
      playCue("cubeRotate");
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setRotation(([x, y, z]) => [x, y + quarterTurn, z]);
      setAnnouncement("Cube rotated right.");
      playCue("cubeRotate");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setRotation(([x, y, z]) => [x - quarterTurn, y, z]);
      setAnnouncement("Cube rotated upward.");
      playCue("cubeRotate");
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setRotation(([x, y, z]) => [x + quarterTurn, y, z]);
      setAnnouncement("Cube rotated downward.");
      playCue("cubeRotate");
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (selectedSkill) return;
      focusSkillDomain(activeDomainId ?? "ai-engineering");
    } else if (event.key === "Escape") {
      event.preventDefault();
      if (selectedSkill) {
        returnToDomain();
        setAnnouncement(`${activeDomain?.title ?? "Domain"} restored.`);
      } else if (activeDomainId) {
        returnCube();
      }
    } else if (event.key.toLowerCase() === "r") {
      event.preventDefault();
      resetCube();
    }
  };

  const navigateSelectedSkill = (direction: -1 | 1) => {
    if (!selectedSkill) return;
    const domain = getDomainById(selectedSkill.domain);
    if (!domain) return;
    const currentIndex = domain.skills.findIndex(
      (skill) => skill.id === selectedSkill.id,
    );
    const nextIndex =
      (currentIndex + direction + domain.skills.length) %
      domain.skills.length;
    const nextSkill = domain.skills[nextIndex];
    navigateSkill(direction);
    if (nextSkill) {
      setAnnouncement(`${nextSkill.name} selected.`);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.button !== 0) return;
    dragState.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      rotation,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.x;
    const deltaY = event.clientY - drag.y;
    if (
      event.pointerType === "touch" &&
      Math.abs(deltaY) > Math.abs(deltaX) * 1.2
    ) {
      return;
    }
    if (Math.abs(deltaX) + Math.abs(deltaY) > 7) {
      drag.moved = true;
      setDragging(true);
    }
    setRotation([
      Math.max(
        -Math.PI * 0.82,
        Math.min(Math.PI * 0.82, drag.rotation[0] + deltaY * 0.006),
      ),
      drag.rotation[1] + deltaX * 0.006,
      drag.rotation[2],
    ]);
  };

  const endPointerDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (drag.moved) {
      setAnnouncement("Cube orientation adjusted.");
      playCue("cubeRotate");
    }
    dragState.current = null;
    window.requestAnimationFrame(() => setDragging(false));
  };

  const fallback = (
    <SkillsFallback
      activeDomainId={activeDomainId}
      onFocusDomain={focusSkillDomain}
    />
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`skills-section${
        activeDomainId ? " has-domain-focus" : ""
      }${selectedSkill ? " has-skill-selection" : ""}${
        reducedMotion ? " is-reduced-motion" : ""
      }`}
      aria-labelledby="skills-title"
      data-render-state={renderState}
    >
      <p id="skills-cube-description" className="sr-only">
        An interactive cube represents six technical domains. Each face
        contains connected skills used across AI, machine learning, backend,
        frontend, data and development workflows.
      </p>
      <div className="skills-assembly" aria-hidden="true">
        <div className="skills-assembly__board">
          {Array.from({ length: 27 }, (_, index) => (
            <i key={index} />
          ))}
        </div>
        <span>PROJECT MODULES / CAPABILITY STRUCTURE</span>
      </div>

      <SkillsIntroduction />

      <div className="skills-system">
        <div className="skills-cube-column">
          <div
            ref={cubeStageRef}
            className={`skills-cube-stage${dragging ? " is-dragging" : ""}`}
            role="application"
            tabIndex={0}
            aria-label="Interactive capability cube"
            aria-describedby="skills-cube-description skills-keyboard-guide"
            data-cursor="rotate-system"
            onKeyDown={handleCubeKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endPointerDrag}
            onPointerCancel={endPointerDrag}
            onDoubleClick={resetCube}
          >
            <div className="skills-cube-stage__frame" aria-hidden="true">
              <span>CAPABILITY MATRIX // 03.072</span>
              <span>{activeDomain?.faceCode ?? "UNRESOLVED STATE"}</span>
            </div>
            {shouldMount && webglAvailable ? (
              <WebGLErrorBoundary fallback={fallback}>
                <SkillsCanvas
                  rotation={rotation}
                  activeDomainId={activeDomainId}
                  selectedSkill={selectedSkill}
                  matchingSkillIds={matchingSkillIds}
                  active={canvasActive}
                  reducedMotion={reducedMotion}
                  interactive={canvasActive}
                  onHover={setHoveredSkill}
                  onSelect={(skill) => {
                    if (!dragging) inspectSkill(skill.id);
                  }}
                />
              </WebGLErrorBoundary>
            ) : (
              fallback
            )}
            {hoveredSkill && !selectedSkill ? (
              <div className="skills-cube-hover" aria-hidden="true">
                <span>{hoveredSkill.shortName}</span>
                <strong>
                  {getDomainById(hoveredSkill.domain)?.faceCode}
                </strong>
              </div>
            ) : null}
          </div>

          <div id="skills-keyboard-guide" className="skills-keyboard-guide">
            <span>ARROW KEYS — ROTATE</span>
            <span>ENTER — SELECT</span>
            <span>ESCAPE — RETURN</span>
            <span>R — RESET</span>
          </div>

          <div className="skills-domain-controls">
            <div className="skills-domain-controls__top">
              <span>SIX CONNECTED FACES</span>
              <button type="button" onClick={resetCube}>
                RESET SYSTEM
              </button>
            </div>
            <div role="group" aria-label="Capability cube domains">
              {SKILL_DOMAINS.map((domain) => (
                <button
                  type="button"
                  key={domain.id}
                  className={
                    activeDomainId === domain.id ? "is-active" : ""
                  }
                  aria-pressed={activeDomainId === domain.id}
                  onClick={() => focusSkillDomain(domain.id)}
                  data-cursor="focus-domain"
                >
                  <span>{domain.faceCode}</span>
                  <strong>{domain.title}</strong>
                  <i>{domain.skills.length} MODULES</i>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="skills-interface-column">
          <SkillsSearch
            query={query}
            filter={filter}
            resultCount={matchingSkills.length}
            onQueryChange={setQuery}
            onFilterChange={setFilter}
          />

          {selectedSkill ? (
            <SkillDetailPanel
              skill={selectedSkill}
              onSelectSkill={inspectSkill}
              onPrevious={() => navigateSelectedSkill(-1)}
              onNext={() => navigateSelectedSkill(1)}
              onReturnToDomain={returnToDomain}
              onReturnToCube={returnCube}
            />
          ) : activeDomain ? (
            <SkillDomainPanel
              domain={activeDomain}
              onSelectSkill={inspectSkill}
              onReturnToCube={returnCube}
            />
          ) : (
            <div className="skills-system-principle">
              <span>STRUCTURAL PRINCIPLE</span>
              <h3>
                {SKILLS_INTRO.principle.map((line) => (
                  <strong key={line}>{line}</strong>
                ))}
              </h3>
              <p>
                Select one of the six faces to reveal how individual tools
                connect across real project systems.
              </p>
            </div>
          )}
        </div>
      </div>

      <SkillDirectory
        activeDomainId={activeDomainId}
        selectedSkillId={selectedSkillId}
        matchingSkillIds={matchingSkillIds}
        searchActive={Boolean(query || filter !== "all")}
        onFocusDomain={focusSkillDomain}
        onSelectSkill={inspectSkill}
      />
      <SkillWorkflows />
      <PhilosophyTransition
        onEnter={() => {
          returnToCube();
          setRotation(INITIAL_ROTATION);
          setAnnouncement("Entering the Philosophy transition.");
          playCue("philosophyTransition");
        }}
      />
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </section>
  );
}
