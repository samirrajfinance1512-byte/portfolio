import Reveal from "@/components/ui/Reveal";

export default function SkillGroup({
  category,
  skills,
  delay = 0,
}: {
  category: string;
  skills: string[];
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="rounded-lg border border-border bg-bg-elevated p-5">
        <h3 className="font-mono text-xs uppercase tracking-widest text-text-tertiary">
          {category}
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-border-strong px-2.5 py-1 text-sm text-text-secondary hover:text-text-primary hover:border-accent-border transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
