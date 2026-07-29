"use client";

import { useCallback, useDeferredValue, useMemo, useState } from "react";
import {
  getDomainById,
  getSkillById,
  SKILL_DOMAINS,
  SKILLS,
  type SkillDomainId,
} from "@/data/skills";

export type SkillFilter = "all" | SkillDomainId;

export function useSkillSystem() {
  const [activeDomainId, setActiveDomainId] =
    useState<SkillDomainId | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(
    null,
  );
  const [filter, setFilter] = useState<SkillFilter>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const activeDomain = getDomainById(activeDomainId);
  const selectedSkill = getSkillById(selectedSkillId);

  const matchingSkills = useMemo(() => {
    return SKILLS.filter((skill) => {
      if (filter !== "all" && skill.domain !== filter) return false;
      if (!deferredQuery) return true;
      const domain = getDomainById(skill.domain);
      const haystack = [
        skill.name,
        skill.summary,
        skill.experienceLabel,
        domain?.title ?? "",
        ...skill.usedFor,
        ...skill.relatedProjects,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(deferredQuery);
    });
  }, [deferredQuery, filter]);

  const matchingSkillIds = useMemo(
    () => new Set(matchingSkills.map((skill) => skill.id)),
    [matchingSkills],
  );

  const focusDomain = useCallback((id: SkillDomainId) => {
    setActiveDomainId(id);
    setSelectedSkillId(null);
  }, []);

  const selectSkill = useCallback((id: string) => {
    const skill = getSkillById(id);
    if (!skill) return;
    setActiveDomainId(skill.domain);
    setSelectedSkillId(skill.id);
  }, []);

  const returnToDomain = useCallback(() => {
    setSelectedSkillId(null);
  }, []);

  const returnToCube = useCallback(() => {
    setSelectedSkillId(null);
    setActiveDomainId(null);
  }, []);

  const navigateSkill = useCallback(
    (direction: -1 | 1) => {
      if (!selectedSkill) return;
      const domain = getDomainById(selectedSkill.domain);
      if (!domain) return;
      const currentIndex = domain.skills.findIndex(
        (skill) => skill.id === selectedSkill.id,
      );
      const nextIndex =
        (currentIndex + direction + domain.skills.length) %
        domain.skills.length;
      setSelectedSkillId(domain.skills[nextIndex]?.id ?? null);
    },
    [selectedSkill],
  );

  const resetSystem = useCallback(() => {
    setSelectedSkillId(null);
    setActiveDomainId(null);
    setFilter("all");
    setQuery("");
  }, []);

  return {
    activeDomain,
    activeDomainId,
    selectedSkill,
    selectedSkillId,
    filter,
    query,
    matchingSkills,
    matchingSkillIds,
    domains: SKILL_DOMAINS,
    setFilter,
    setQuery,
    focusDomain,
    selectSkill,
    returnToDomain,
    returnToCube,
    navigateSkill,
    resetSystem,
  };
}
