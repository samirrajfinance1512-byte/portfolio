import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { currentlyExploring } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="01 — Profile" title="About" />
        </Reveal>

        <div className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-12">
          <Reveal delay={0.05}>
            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-text-secondary max-w-2xl">
              <p>
                I&apos;m a Mathematics &amp; Computing student at IIT Guwahati interested in
                building systems where algorithms, mathematics, and software engineering
                intersect.
              </p>
              <p>
                My work spans machine learning, computer vision, full-stack development,
                operating systems, algorithms, and quantitative research.
              </p>
              <p>
                I&apos;ve worked on everything from kernel extensions and multi-agent
                pathfinding to real-time web applications, ML-based trading research, and
                model compression for resource-constrained devices.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-lg border border-border bg-bg-elevated p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-text-tertiary">
                Currently exploring
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {currentlyExploring.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border-strong bg-bg-elevated-2 px-3 py-1.5 text-sm text-text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
