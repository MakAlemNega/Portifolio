import { education } from '../data/Education';

export default function Education() {
  return (
    <section className="section" aria-labelledby="education-heading">
      <div className="container">
        <header className="mb-12 text-center">
          <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">EDUCATION</p>
          <h2 id="education-heading" className="font-[VT323] text-4xl md:text-5xl glow glow-green">
            EDUCATION
          </h2>
        </header>

        <div className="space-y-6 max-w-3xl mx-auto">
          {education.map((edu) => (
            <article key={edu.id} className="card relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--accent-primary)] to-[var(--accent-secondary)]" aria-hidden="true" />
              <div className="relative p-6 pl-8">
                <h3 className="mb-2 font-[VT323] text-2xl glow glow-green">
                  {edu.degree}
                </h3>
                <p className="mb-2 text-[var(--accent-secondary)] font-[VT323] text-lg tracking-wide">
                  {edu.institution}
                </p>
                <p className="mb-4 text-[var(--fg-muted)] font-[VT323] text-sm tracking-wide">
                  {edu.period}
                </p>
                <p className="mb-6 text-[var(--fg)] leading-relaxed">
                  {edu.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.highlights.map((highlight) => (
                    <span key={highlight} className="badge font-[VT323] text-xs text-[var(--accent-primary)] border-[var(--accent-primary)] glow glow-green">
                      {highlight}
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