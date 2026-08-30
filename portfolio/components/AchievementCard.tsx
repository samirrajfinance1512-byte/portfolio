import { Trophy } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import type { Achievement } from "@/lib/data";

export default function AchievementCard({
  achievement,
  delay = 0,
}: {
  achievement: Achievement;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="h-full rounded-lg border border-border bg-bg-elevated p-5 hover:border-border-strong transition-colors">
        <Trophy size={18} strokeWidth={1.75} className="text-accent" />
        <h3 className="mt-3 font-display text-base font-semibold text-text-primary leading-snug">
          {achievement.title}
        </h3>
        {achievement.org && (
          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-text-tertiary">
            {achievement.org}
          </p>
        )}
        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          {achievement.description}
        </p>
      </div>
    </Reveal>
  );
}
