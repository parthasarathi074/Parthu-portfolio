import { useEffect, useRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectDetailsModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto holo-panel rounded-2xl p-6 sm:p-8 space-y-6 border border-sith/50 shadow-[0_0_48px_rgba(229,9,20,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-[11px] font-display tracking-[0.22em] uppercase text-sith">
              {project.categoryLabel}
            </p>
            <h3
              id="project-modal-title"
              className="font-cinematic text-2xl sm:text-3xl font-bold uppercase text-white leading-tight"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-lg border border-white/15 bg-black/70 text-silver hover:text-white hover:border-sith transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sith shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="saber-line w-32" aria-hidden="true" />

        <div className="space-y-5 text-sm text-silver leading-relaxed">
          <section className="space-y-1.5">
            <h4 className="text-[11px] font-display tracking-[0.2em] uppercase text-amber-400/90">
              Project Overview
            </h4>
            <p className="text-stark/90">{project.summary}</p>
          </section>

          <section className="space-y-1.5">
            <h4 className="text-[11px] font-display tracking-[0.2em] uppercase text-amber-400/90">
              Problem Addressed
            </h4>
            <p>{project.problem}</p>
          </section>

          <section className="space-y-2">
            <h4 className="text-[11px] font-display tracking-[0.2em] uppercase text-amber-400/90">
              Key Implemented Features
            </h4>
            <ul className="space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-sith shrink-0"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2">
            <h4 className="text-[11px] font-display tracking-[0.2em] uppercase text-amber-400/90">
              Relevant Engineering Methods
            </h4>
            <ul className="space-y-1.5">
              {project.methods.map((method) => (
                <li key={method} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-400/80 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{method}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2">
            <h4 className="text-[11px] font-display tracking-[0.2em] uppercase text-amber-400/90">
              Verified Technical Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded bg-black/75 border border-white/15 text-xs text-stark/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="saber-btn px-5 py-2.5 rounded-full text-xs font-display tracking-[0.14em] uppercase text-white inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>View on GitHub</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="saber-btn-outline px-5 py-2.5 rounded-full text-xs font-display tracking-[0.14em] uppercase text-white inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sith"
              >
                <ExternalLink className="w-4 h-4 text-sith" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-white/15 text-xs font-display tracking-[0.14em] uppercase text-silver hover:text-white hover:border-white/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sith"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
