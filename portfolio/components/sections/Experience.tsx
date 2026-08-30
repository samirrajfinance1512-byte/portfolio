import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="02 — Timeline" title="Experience" />
        </Reveal>

        <div className="mt-14 max-w-3xl">
          <ExperienceTimeline items={experience} />
        </div>
      </div>
    </section>
  );
}
