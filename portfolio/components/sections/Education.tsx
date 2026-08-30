import { ExternalLink, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { education, certifications } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="06 — Education" title="Education & Certifications" />
        </Reveal>

        <div className="mt-10 grid lg:grid-cols-[1.3fr_1fr] gap-10">
          <Reveal delay={0.05}>
            <div className="rounded-lg border border-border bg-bg-elevated p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <GraduationCap size={20} strokeWidth={1.75} className="text-accent mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-text-primary">
                    {education.institute}
                  </h3>
                  <p className="mt-0.5 text-sm text-text-secondary">{education.degree}</p>
                  <div className="mt-1 flex items-center gap-3 font-mono text-xs text-text-tertiary">
                    <span>{education.duration}</span>
                    <span>·</span>
                    <span>CGPA {education.cgpa}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                {Object.entries(education.coursework).map(([group, courses]) => (
                  <div key={group}>
                    <h4 className="font-mono text-[11px] uppercase tracking-widest text-text-tertiary">
                      {group}
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {courses.map((course) => (
                        <span
                          key={course}
                          className="rounded border border-border px-2 py-1 text-xs text-text-secondary"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-text-tertiary mb-4">
                Certifications
              </h4>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-lg border border-border bg-bg-elevated p-4 hover:border-border-strong transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h5 className="text-sm font-medium text-text-primary leading-snug">
                        {cert.title}
                      </h5>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View credential for ${cert.title}`}
                          className="text-text-tertiary hover:text-accent transition-colors shrink-0"
                        >
                          <ExternalLink size={13} strokeWidth={1.75} />
                        </a>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-text-secondary">
                      {cert.issuer} · {cert.issued}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-text-tertiary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
