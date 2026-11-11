import { skillCategories, getSkillsByCategory } from '../data/Skills';

export default function TechnicalSkills() {
  return (
    <section className="section" aria-labelledby="technical-skills-heading">
      <div className="container">
        <header className="mb-12 text-center">
          <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">TECHNICAL SPECIFICATIONS</p>
          <h2 id="technical-skills-heading" className="font-[VT323] text-4xl md:text-5xl glow glow-green">
            TECH STACK
          </h2>
        </header>

        <div className="space-y-8 max-w-4xl mx-auto">
          {skillCategories.map((category) => {
            const categorySkills = getSkillsByCategory(category.id);
            if (categorySkills.length === 0) return null;

            return (
              <div key={category.id} className="card">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-dim)]">
                  <h3 className="font-[VT323] text-xl text-[var(--accent-secondary)] tracking-wide">
                    {category.label}
                  </h3>
                  <span className="font-[VT323] text-sm text-[var(--fg-muted)]">
                    {categorySkills.length} MODULES
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {categorySkills.map((skill) => (
                    <div key={skill.name} className="relative group">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-[VT323] text-sm tracking-wider text-[var(--fg)]">
                          {skill.name}
                        </span>
                        <span className="font-[VT323] text-sm text-[var(--accent-primary)] glow glow-green">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-[var(--bg)] border border-[var(--border-dim)] overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] glow glow-green"
                          style={{ width: `${skill.level}%` }}
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${skill.name} proficiency`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}