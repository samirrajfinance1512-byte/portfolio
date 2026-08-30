"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/data";
import ProjectVisual from "./ProjectVisual";
import { GithubIcon } from "@/components/ui/icons";

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`group relative rounded-lg border border-border bg-bg-elevated overflow-hidden hover:border-border-strong transition-colors ${
        featured ? "lg:grid lg:grid-cols-[1.1fr_1fr]" : "flex flex-col"
      }`}
    >
      <div
        className={`relative overflow-hidden border-border ${
          featured ? "aspect-[16/10] lg:aspect-auto border-b lg:border-b-0 lg:border-r" : "aspect-[16/10] border-b"
        }`}
      >
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]">
          <ProjectVisual type={project.visual} />
        </div>
        {project.badge && (
          <span className="absolute top-3 left-3 rounded-full border border-accent-border bg-bg/80 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-accent">
            {project.badge}
          </span>
        )}
      </div>

      <div className={`flex flex-col p-6 ${featured ? "sm:p-8 justify-center" : "flex-1"}`}>
        <span className="font-mono text-[11px] uppercase tracking-wide text-text-tertiary">
          {project.category}
        </span>
        <h3
          className={`mt-2 font-display font-semibold text-text-primary tracking-tight ${
            featured ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-text-secondary">{project.subtitle}</p>

        <p className="mt-4 text-sm sm:text-base text-text-secondary leading-relaxed">
          {project.description}
        </p>

        {featured && (
          <ul className="mt-5 space-y-2">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-text-secondary leading-relaxed">
                <span className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-text-secondary"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary hover:text-accent transition-colors"
          >
            <GithubIcon width={15} height={15} />
            Code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary hover:text-accent transition-colors"
            >
              <ExternalLink size={15} strokeWidth={1.75} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
