import { Mail } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { profile } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-border bg-grid">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
            08 — Get in touch
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-text-primary text-balance">
            Let&apos;s build something interesting.
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-base sm:text-lg text-text-secondary leading-relaxed">
            I&apos;m interested in software engineering, machine learning, systems, and
            quantitative research opportunities.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent/90 transition-colors"
            >
              <Mail size={15} strokeWidth={1.75} />
              Email Me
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
          </div>

          <div className="mt-8 flex flex-col items-center gap-1 font-mono text-sm text-text-tertiary">
  <p>{profile.email}</p>
  <a href={`tel:${profile.phone}`} className="hover:text-text-primary transition-colors">
    {profile.phone}
  </a>
</div>
        </Reveal>
      </div>
    </section>
  );
}
