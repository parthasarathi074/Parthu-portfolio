import { Github, Linkedin, Mail } from 'lucide-react';
import { OWNER } from '../data/portfolio';

export function ContactSection() {
  return (
    <section id="contact" className="pt-20 pb-12 space-y-10">
      <header className="space-y-2.5">
        <p className="text-[11px] font-display tracking-[0.25em] uppercase text-amber-400/90">
          Direct Transmission
        </p>
        <h2 className="font-cinematic text-3xl sm:text-4xl font-bold uppercase tracking-wide text-white">
          Contact
        </h2>
        <div className="saber-line w-36 pt-0.5" aria-hidden="true" />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <a
          href={`mailto:${OWNER.email}`}
          className="holo-panel rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-sith hover:shadow-[0_0_26px_rgba(229,9,20,0.2)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sith"
        >
          <div className="min-w-0">
            <div className="text-[11px] font-display tracking-[0.22em] uppercase text-sith mb-1">
              Email
            </div>
            <div className="text-sm font-semibold text-white truncate">{OWNER.email}</div>
          </div>
          <Mail className="w-5 h-5 text-sith shrink-0" aria-hidden="true" />
        </a>

        <a
          href={OWNER.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="holo-panel rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-sith hover:shadow-[0_0_26px_rgba(229,9,20,0.2)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sith"
        >
          <div className="min-w-0">
            <div className="text-[11px] font-display tracking-[0.22em] uppercase text-sith mb-1">
              LinkedIn
            </div>
            <div className="text-sm font-semibold text-white truncate">{OWNER.name}</div>
          </div>
          <Linkedin className="w-5 h-5 text-sith shrink-0" aria-hidden="true" />
        </a>

        <a
          href={OWNER.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="holo-panel rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-sith hover:shadow-[0_0_26px_rgba(229,9,20,0.2)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sith"
        >
          <div className="min-w-0">
            <div className="text-[11px] font-display tracking-[0.22em] uppercase text-sith mb-1">
              GitHub
            </div>
            <div className="text-sm font-semibold text-white truncate">
              github.com/parthasarathi074
            </div>
          </div>
          <Github className="w-5 h-5 text-sith shrink-0" aria-hidden="true" />
        </a>
      </div>

      <footer className="pt-10 text-center space-y-2.5">
        <p className="font-cinematic text-base sm:text-xl font-bold tracking-[0.14em] uppercase text-white">
          &ldquo;{OWNER.closingLine}&rdquo;
        </p>
        <p className="text-xs text-silver/70">
          Personal fan-themed portfolio by {OWNER.name}. Not an official Star Wars website.
        </p>
      </footer>
    </section>
  );
}
