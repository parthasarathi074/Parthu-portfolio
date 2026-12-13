import { useMemo, useState } from 'react';
import { SKILL_CATEGORIES, SkillNode } from '../data/portfolio';

interface IndexedSkill extends SkillNode {
  categoryId: string;
  categoryLabel: string;
}

export function SkillsExplorer() {
  const allSkills = useMemo<IndexedSkill[]>(
    () =>
      SKILL_CATEGORIES.flatMap((category) =>
        category.skills.map((skill) => ({
          ...skill,
          categoryId: category.id,
          categoryLabel: category.label
        }))
      ),
    []
  );

  const [selectedName, setSelectedName] = useState<string>(allSkills[0]?.name ?? 'Python');

  const selectedSkill = useMemo(
    () => allSkills.find((s) => s.name === selectedName) ?? allSkills[0],
    [allSkills, selectedName]
  );

  return (
    <section id="skills" className="py-24 space-y-8">
      <header className="space-y-3">
        <h2 className="font-cinematic text-3xl sm:text-4xl font-bold uppercase tracking-wide text-white">
          Technical Skills
        </h2>
        <div className="saber-line w-40" aria-hidden="true" />
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5"
          role="listbox"
          aria-label="Technical skills"
        >
          {allSkills.map((skill) => {
            const isSelected = skill.name === selectedSkill?.name;
            return (
              <button
                key={skill.name}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedName(skill.name)}
                className={`text-left rounded-xl p-4 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sith ${
                  isSelected
                    ? 'holo-panel border-sith bg-sith/10 shadow-[0_0_24px_rgba(229,9,20,0.28)]'
                    : 'holo-panel hover:border-sith/60 hover:-translate-y-0.5'
                }`}
              >
                <div className="font-display text-sm font-bold text-white">{skill.name}</div>
                <div className="text-[11px] text-silver/75 mt-1">{skill.categoryLabel}</div>
              </button>
            );
          })}
        </div>

        {selectedSkill && (
          <aside
            aria-live="polite"
            className="lg:col-span-4 holo-panel rounded-2xl p-6 space-y-4 lg:sticky lg:top-24 border-sith/40"
          >
            <div className="space-y-2.5">
              <p className="text-[11px] font-display tracking-[0.22em] uppercase text-amber-400/90">
                Selected Module
              </p>
              <h3 className="font-cinematic text-2xl sm:text-3xl font-bold uppercase text-white leading-tight">
                {selectedSkill.name}
              </h3>
              <span className="inline-block px-2.5 py-1 rounded border border-sith/50 bg-sith/15 text-[10px] font-display tracking-[0.18em] uppercase text-sith">
                {selectedSkill.categoryLabel}
              </span>
            </div>

            <p className="text-sm text-silver leading-relaxed">{selectedSkill.description}</p>

            <div className="pt-3 border-t border-white/10 space-y-1.5">
              <p className="text-[10px] font-display tracking-[0.2em] uppercase text-amber-400/80">
                Applied In Engineering Work
              </p>
              <p className="text-sm text-stark/90 leading-relaxed">{selectedSkill.appliedIn}</p>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
