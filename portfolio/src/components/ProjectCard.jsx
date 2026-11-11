export default function ProjectCard({ project }) {
  return (
    <article className="card group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/5 via-transparent to-[var(--accent-secondary)]/5 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
      <div className="relative p-6">
        <div className="mb-4 flex items-center gap-2">
          <span className="px-2 py-0.5 font-[VT323] text-xs text-[var(--accent-secondary)] border border-[var(--accent-secondary)] glow glow-amber">
            {project.year}
          </span>
          {project.featured && (
            <span className="px-2 py-0.5 font-[VT323] text-xs text-[var(--accent-primary)] border border-[var(--accent-primary)] glow glow-green">
              FEATURED
            </span>
          )}
        </div>

        <h3 className="mb-3 font-[VT323] text-2xl glow glow-green group-hover:glow-amber transition-all">
          {project.title}
        </h3>

        <p className="mb-6 text-[var(--fg)] leading-relaxed">
          {project.description}
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="badge font-[VT323] text-xs">
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="badge font-[VT323] text-xs text-[var(--accent-secondary)] border-[var(--accent-secondary)]">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--border-dim)]">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 font-[VT323] text-sm tracking-wider border-2 border-[var(--border-dim)] text-[var(--fg-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:glow hover:glow-green transition-all"
            >
              GITHUB
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 font-[VT323] text-sm tracking-wider border-2 border-[var(--accent-secondary)] text-[var(--accent-secondary)] glow glow-amber hover:bg-[var(--accent-secondary)] hover:text-[var(--bg)] hover:glow-none transition-all"
            >
              LIVE DEMO
            </a>
          )}
        </div>
      </div>
    </article>
  );
}