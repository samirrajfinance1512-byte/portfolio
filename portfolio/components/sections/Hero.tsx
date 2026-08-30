"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { profile, heroMetrics } from "@/lib/data";
import HeroVisual from "@/components/HeroVisual";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-grid overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <span className="font-mono text-xs sm:text-sm tracking-[0.2em] text-accent uppercase">
              {profile.eyebrow}
            </span>

            <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-text-primary text-balance">
              {profile.name}
            </h1>

            <p className="mt-4 text-lg sm:text-xl text-text-secondary font-medium text-balance">
              {profile.tagline}
            </p>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-text-secondary">
              {profile.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent/90 transition-colors"
              >
                View Projects
                <ArrowRight
                  size={15}
                  strokeWidth={2}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border-strong px-5 py-2.5 text-sm font-medium text-text-primary hover:border-accent-border hover:bg-accent-dim transition-colors"
              >
                <GithubIcon width={15} height={15} />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border-strong px-5 py-2.5 text-sm font-medium text-text-primary hover:border-accent-border hover:bg-accent-dim transition-colors"
              >
                <LinkedinIcon width={15} height={15} />
                LinkedIn
              </a>
              <a
                href={profile.cvPath}
                download
                className="inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                <FileDown size={15} strokeWidth={1.75} />
                Download CV
              </a>
            </div>

            <dl className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-7 max-w-xl border-t border-border pt-8">
              {heroMetrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="sr-only">{metric.label}</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-semibold text-text-primary">
                    {metric.value}
                  </dd>
                  <dd className="mt-1 font-mono text-[11px] sm:text-xs uppercase tracking-wide text-text-tertiary">
                    {metric.label}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden sm:block"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
