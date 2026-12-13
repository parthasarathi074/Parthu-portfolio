export type ProjectFilterValue = 'all' | 'agentic' | 'analytics' | 'ml';

const FILTER_OPTIONS: { value: ProjectFilterValue; label: string }[] = [
  { value: 'all', label: 'ALL' },
  { value: 'agentic', label: 'AGENTIC AI' },
  { value: 'analytics', label: 'ANALYTICS' },
  { value: 'ml', label: 'BIG DATA & ML' }
];

interface ProjectFilterProps {
  activeFilter: ProjectFilterValue;
  onChange: (filter: ProjectFilterValue) => void;
}

export function ProjectFilter({ activeFilter, onChange }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter projects by category">
      {FILTER_OPTIONS.map((option) => {
        const isActive = activeFilter === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`px-4 py-2 rounded-full text-[11px] font-display tracking-[0.16em] uppercase transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sith ${
              isActive
                ? 'saber-btn text-white font-semibold'
                : 'bg-black/65 border border-white/15 text-silver hover:border-sith/60 hover:text-white'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
