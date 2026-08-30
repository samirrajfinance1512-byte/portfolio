"use client";

import { projectFilters } from "@/lib/data";

export default function ProjectFilter({
  active,
  onChange,
}: {
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 overflow-x-auto scrollbar-none" role="tablist" aria-label="Filter projects by category">
      {projectFilters.map((filter) => (
        <button
          key={filter.value}
          role="tab"
          aria-selected={active === filter.value}
          onClick={() => onChange(filter.value)}
          className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors border ${
            active === filter.value
              ? "bg-accent text-white border-accent"
              : "border-border-strong text-text-secondary hover:text-text-primary hover:border-accent-border"
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
