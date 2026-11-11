import { skillCategories, getSkillsByCategory } from '../data/Skills';

export default function Skills() {
  return (
    <section className="section" aria-labelledby="skills-heading">
      <div className="container">
        <header className="mb-12 text-center">
          <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">TECHNICAL SPECIFICATIONS</p>
          <h2 id="skills-heading" className="font-[VT323] text-4xl md:text-5xl glow glow-green">
            SKILLS
          </h2>
        </header>

        <div className="space-y-10">
          {skillCategories.map((category) => {
            const categorySkills = getSkillsByCategory(category.id);
            if (categorySkills.length === 0) return null;

            return (
              <div key={category.id} className="card">
                <h3 className="mb-6 font-[VT323] text-2xl text-[var(--accent-secondary)] tracking-wide border-b border-[var(--border-dim)] pb-3">
                  {category.label}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {categorySkills.map((skill) => (
                    <div
                      key={skill.name}
                      className="relative group"
                    >
                      <span className="inline-block px-4 py-2 font-[VT323] text-sm tracking-wider border border-[var(--border-dim)] text-[var(--fg-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:glow hover:glow-green transition-all">
                        {skill.name}
                      </span>
                      <div className="absolute bottom-full left-0 mb-2 px-3 py-1.5 text-xs font-[IBM_Plex_Mono] bg-[var(--accent-primary)] text-[var(--bg)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        PROFICIENCY: {skill.level}%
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