import { Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-text-tertiary">© 2026 Samir Raj</p>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-text-tertiary hover:text-text-primary transition-colors"
          >
            <GithubIcon width={15} height={15} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-text-tertiary hover:text-text-primary transition-colors"
          >
            <LinkedinIcon width={15} height={15} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-text-tertiary hover:text-text-primary transition-colors"
          >
            <Mail size={15} strokeWidth={1.75} />
          </a>
        </div>

        <p className="font-mono text-xs text-text-tertiary">Built with Next.js</p>
      </div>
    </footer>
  );
}
