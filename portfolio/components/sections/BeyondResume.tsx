import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { codingActivity } from "@/lib/data";
import { GithubIcon } from "@/components/ui/icons";

export default function BeyondResume() {
  return (
    <section className="py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="07 — Outside the Classroom" title="Beyond the Resume" />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            <div className="rounded-lg border border-border bg-bg-elevated p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-text-tertiary">
                Codeforces
              </p>
              <p className="mt-3 font-display text-3xl font-semibold text-text-primary">
                {codingActivity.codeforcesRating}
              </p>
              <p className="mt-1 text-sm text-text-secondary">{codingActivity.codeforcesLabel}</p>
            </div>

            <div className="rounded-lg border border-border bg-bg-elevated p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-text-tertiary">
                Problem Solving
              </p>
              <p className="mt-3 font-display text-3xl font-semibold text-text-primary">
                {codingActivity.dsaCount}
              </p>
              <p className="mt-1 text-sm text-text-secondary">DSA problems solved</p>
            </div>

            <a
              href={codingActivity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg border border-border bg-bg-elevated p-6 hover:border-accent-border hover:bg-accent-dim transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <GithubIcon width={20} height={20} className="text-text-primary" />
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  className="text-text-tertiary group-hover:text-accent transition-colors"
                />
              </div>
              <p className="mt-3 text-sm text-text-secondary">
                Public repositories and project history on GitHub
              </p>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
