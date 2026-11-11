import { NavLink } from 'react-router-dom';
import { getFeaturedProjects } from '../data/Projects';

export default function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section className="section" aria-labelledby="featured-heading">
      <div className="container">
        <header className="mb-12 text-center">
          <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">SELECTED WORK</p>
          <h2 id="featured-heading" className="font-[VT323] text-4xl md:text-5xl glow glow-green">
            PROJECTS
          </h2>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.id} className="card group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/5 via-transparent to-[var(--accent-secondary)]/5 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              <div className="relative p-6">
                <h3 className="mb-3 font-[VT323] text-2xl glow glow-green group-hover:glow-amber transition-all">
                  {project.title}
                </h3>

                <p className="mb-6 text-[var(--fg)] leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="badge font-[VT323] text-xs">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="badge font-[VT323] text-xs text-[var(--accent-secondary)] border-[var(--accent-secondary)]">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                <NavLink
                  to="/projects"
                  className="inline-flex items-center gap-2 font-[VT323] text-sm tracking-wider text-[var(--accent-primary)] glow glow-green hover:glow-amber hover:text-[var(--accent-secondary)] transition-all"
                >
                  VIEW DETAILS
                  <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </NavLink>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <NavLink
            to="/projects"
            className="inline-flex items-center justify-center px-8 py-3 font-[VT323] text-lg tracking-wider border-2 border-[var(--border-dim)] text-[var(--fg-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:glow hover:glow-green transition-all"
          >
            ALL PROJECTS
          </NavLink>
        </div>
      </div>
    </section>
  );
}