import {
  SKILL_DOMAINS,
  type SkillDomainId,
} from "@/data/skills";
import type { SkillFilter } from "@/hooks/useSkillSystem";

export function SkillsSearch({
  query,
  filter,
  resultCount,
  onQueryChange,
  onFilterChange,
}: {
  query: string;
  filter: SkillFilter;
  resultCount: number;
  onQueryChange: (query: string) => void;
  onFilterChange: (filter: SkillFilter) => void;
}) {
  const filters: Array<{
    id: SkillFilter;
    label: string;
  }> = [
    { id: "all", label: "ALL DOMAINS" },
    ...SKILL_DOMAINS.map((domain) => ({
      id: domain.id as SkillDomainId,
      label: domain.shortTitle,
    })),
  ];

  return (
    <div className="skill-search">
      <label htmlFor="skill-system-search">SEARCH THE SYSTEM</label>
      <div className="skill-search__field">
        <input
          id="skill-system-search"
          type="search"
          value={query}
          placeholder="SEARCH THE SYSTEM"
          autoComplete="off"
          onChange={(event) => onQueryChange(event.target.value)}
        />
        {query ? (
          <button
            type="button"
            onClick={() => onQueryChange("")}
            aria-label="Clear skill search"
          >
            CLEAR
          </button>
        ) : null}
        <span aria-live="polite">{resultCount} MODULES</span>
      </div>
      <div className="skill-search__filters" aria-label="Filter skill domains">
        {filters.map((item) => (
          <button
            type="button"
            key={item.id}
            className={filter === item.id ? "is-active" : ""}
            aria-pressed={filter === item.id}
            onClick={() => onFilterChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
