"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useSkillSystem } from "@/hooks/useSkillSystem";
import { getProjectByTitle } from "@/data/projects";
import { getDomainById, SKILL_DOMAINS } from "@/data/skills";
import { Badge } from "@/components/ui/Badge";

export function SkillsExplorer() {
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement>(null);
  const {
    filter,
    query,
    matchingSkills,
    selectedSkill,
    setFilter,
    setQuery,
    selectSkill,
    returnToDomain,
  } = useSkillSystem();

  const closeDialog = () => {
    returnToDomain();
    window.requestAnimationFrame(() => returnFocusRef.current?.focus());
  };

  useEffect(() => {
    if (!selectedSkill) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        returnToDomain();
        window.requestAnimationFrame(() => returnFocusRef.current?.focus());
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [returnToDomain, selectedSkill]);

  return (
    <div className="skills-explorer">
      <div className="skills-toolbar">
        <label className="skills-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search capabilities</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search capabilities"
          />
        </label>
        <div className="skill-filters" aria-label="Filter capabilities">
          <button
            type="button"
            className={filter === "all" ? "is-active" : undefined}
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          {SKILL_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              className={filter === domain.id ? "is-active" : undefined}
              aria-pressed={filter === domain.id}
              onClick={() => setFilter(domain.id)}
            >
              {domain.shortTitle}
            </button>
          ))}
        </div>
      </div>

      <p className="skills-results" aria-live="polite">
        {matchingSkills.length} capabilities shown
      </p>

      {matchingSkills.length ? (
        <div className="skills-domain-list">
          {SKILL_DOMAINS.map((domain) => {
            const skills = matchingSkills.filter(
              (skill) => skill.domain === domain.id,
            );
            if (!skills.length) return null;

            return (
              <section
                key={domain.id}
                className="skill-domain"
                aria-labelledby={`domain-${domain.id}`}
              >
                <header className="skill-domain__header">
                  <div>
                    <p className="eyebrow">{domain.faceCode}</p>
                    <h2 id={`domain-${domain.id}`}>{domain.title}</h2>
                  </div>
                  <p>{domain.description}</p>
                </header>
                <div className="skill-grid">
                  {skills.map((skill) => (
                    <button
                      key={skill.id}
                      type="button"
                      className="skill-card"
                      onClick={(event) => {
                        returnFocusRef.current = event.currentTarget;
                        selectSkill(skill.id);
                      }}
                      aria-haspopup="dialog"
                    >
                      <span>{skill.name}</span>
                      <small>{skill.experienceLabel}</small>
                      <p>{skill.summary}</p>
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No matching capability</h2>
          <p>Try a broader term or choose another domain.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
          >
            Clear filters
          </button>
        </div>
      )}

      {selectedSkill ? (
        <div
          className="skill-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <section
            ref={dialogRef}
            className="skill-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-dialog-title"
          >
            <button
              ref={closeRef}
              type="button"
              className="skill-dialog__close"
              onClick={closeDialog}
              aria-label="Close capability details"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <p className="eyebrow">
              {getDomainById(selectedSkill.domain)?.title}
            </p>
            <h2 id="skill-dialog-title">{selectedSkill.name}</h2>
            <Badge>{selectedSkill.experienceLabel}</Badge>
            <p>{selectedSkill.summary}</p>
            <h3>Used for</h3>
            <ul>
              {selectedSkill.usedFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {selectedSkill.relatedProjects.length ? (
              <>
                <h3>Related projects</h3>
                <div className="skill-dialog__projects">
                  {selectedSkill.relatedProjects.map((title) => {
                    const project = getProjectByTitle(title);
                    return project ? (
                      <Link
                        key={title}
                        href={`/projects/${project.slug}`}
                        onClick={closeDialog}
                      >
                        {project.title}
                      </Link>
                    ) : (
                      <span key={title}>{title}</span>
                    );
                  })}
                </div>
              </>
            ) : null}
          </section>
        </div>
      ) : null}
    </div>
  );
}
