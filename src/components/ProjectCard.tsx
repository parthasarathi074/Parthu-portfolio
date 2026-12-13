import { ArrowUpRight, Github } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem, triggerEl: HTMLButtonElement) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  return (
    <article className="holo-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:border-sith/65 hover:shadow-[0_0_30px_rgba(229,9,20,0.16)]">
      <div className="space-y-3.5">
        <div className="text-[11px] font-display tracking-[0.22em] uppercase text-sith">
          {project.categoryLabel}
        </div>
        <h3 className="font-cinematic text-xl sm:text-2xl font-bold uppercase text-white leading-snug">
          {project.title}
        </h3>
        <p className="text-sm text-silver leading-relaxed">{project.summary}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded bg-black/70 border border-white/15 text-[11px] text-silver/90"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 pt-3 border-t border-white/10">
        <button
          type="button"
          onClick={(e) => onInspect(project, e.currentTarget)}
          className="inline-flex items-center gap-1.5 text-xs font-display tracking-[0.16em] uppercase text-white hover:text-sith transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sith rounded px-1 py-0.5"
        >
          <span>Inspect Project</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-sith" aria-hidden="true" />
        </button>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-silver hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sith rounded px-1 py-0.5"
        >
          <Github className="w-4 h-4" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      </div>
    </article>
  );
}
