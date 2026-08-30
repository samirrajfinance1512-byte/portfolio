import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import SkillGroup from "@/components/SkillGroup";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="04 — Toolbox" title="Technical Skills" />
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, i) => (
            <SkillGroup
              key={group.category}
              category={group.category}
              skills={group.skills}
              delay={i * 0.04}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
