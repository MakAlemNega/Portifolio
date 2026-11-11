import { experience } from '../data/Experience';

export default function Experience() {
  return (
    <section className="section" aria-labelledby="experience-heading">
      <div className="container">
        <header className="mb-12 text-center">
          <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">WORK HISTORY</p>
          <h2 id="experience-heading" className="font-[VT323] text-4xl md:text-5xl glow glow-green">
            EXPERIENCE
          </h2>
        </header>

        <div className="space-y-6 max-w-3xl mx-auto">
          {experience.map((exp, index) => (
            <article key={exp.id} className="card relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--accent-secondary)] to-[var(--accent-primary)]" aria-hidden="true" />
              <div className="relative p-6 pl-8">
                <div className="mb-4 flex flex-wrap items-center gap-4">
                  <span className="px-3 py-1 font-[VT323] text-sm text-[var(--accent-secondary)] border border-[var(--accent-secondary)] glow glow-amber">
                    {index + 1}
                  </span>
                  <span className="px-3 py-1 font-[VT323] text-sm text-[var(--fg-muted)] border border-[var(--border-dim)]">
                    {exp.period}
                  </span>
                </div>

                <h3 className="mb-2 font-[VT323] text-2xl glow glow-green">
                  {exp.role}
                </h3>
                <p className="mb-4 text-[var(--accent-secondary)] font-[VT323] text-lg tracking-wide">
                  {exp.company}
                </p>
                <p className="mb-6 text-[var(--fg)] leading-relaxed">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="badge font-[VT323] text-xs text-[var(--accent-primary)] border-[var(--accent-primary)] glow glow-green">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}