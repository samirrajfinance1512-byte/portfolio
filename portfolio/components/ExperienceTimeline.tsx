import { Award } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { GithubIcon } from "@/components/ui/icons";
import type { ExperienceItem } from "@/lib/data";

export default function ExperienceTimeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="relative">
      {items.map((item, i) => (
        <Reveal key={item.role + item.org} delay={i * 0.08}>
          <li className="relative pl-8 sm:pl-10 pb-14 last:pb-0">
            {i !== items.length - 1 && (
              <span
                className="absolute left-[5px] sm:left-[7px] top-3 bottom-0 w-px bg-border"
                aria-hidden="true"
              />
            )}
            <span
              className="absolute left-0 top-1.5 h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 rounded-full bg-bg border-2 border-accent"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-text-primary">
                {item.role}
              </h3>
              <span className="font-mono text-xs text-text-tertiary uppercase tracking-wide">
                {item.period}
              </span>
            </div>

            <p className="mt-1 text-sm sm:text-base text-accent font-medium">
              {item.org} <span className="text-text-tertiary font-normal">· {item.location}</span>
            </p>

            <ul className="mt-4 space-y-2.5 max-w-2xl">
              {item.bullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-sm sm:text-base text-text-secondary leading-relaxed"
                >
                  <span className="mt-2.5 h-1 w-1 rounded-full bg-text-tertiary shrink-0" />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {item.github && (
                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-text-secondary hover:text-accent transition-colors"
                >
                  <GithubIcon width={13} height={13} />
                  Repository
                </a>
              )}
            </div>

            {item.highlight && (
              <div className="mt-4 inline-flex items-start gap-2.5 rounded-md border border-accent-border bg-accent-dim px-4 py-3 max-w-2xl">
                <Award size={16} strokeWidth={1.75} className="text-accent mt-0.5 shrink-0" />
                <p className="text-sm text-text-primary leading-relaxed">{item.highlight}</p>
              </div>
            )}
          </li>
        </Reveal>
      ))}
    </ol>
  );
}
