"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ProjectFilter from "@/components/projects/ProjectFilter";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/lib/data";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  const filteredRest =
    filter === "All" ? rest : rest.filter((p) => p.filterCategories.includes(filter as never));

  const showFeatured = filter === "All" || featured?.filterCategories.includes(filter as never);

  return (
    <section id="projects" className="py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="03 — Selected Work"
            title="Projects"
            description="Systems, models, and applications built end-to-end — from kernel extensions to production web platforms."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8">
            <ProjectFilter active={filter} onChange={setFilter} />
          </div>
        </Reveal>

        <div className="mt-10 space-y-6">
          {featured && showFeatured && <ProjectCard project={featured} featured />}

          <div className="grid sm:grid-cols-2 gap-6">
            {filteredRest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {!showFeatured && filteredRest.length === 0 && (
            <p className="text-text-secondary text-sm py-10 text-center">
              No projects in this category yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
