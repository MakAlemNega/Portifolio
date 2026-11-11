import { projects } from '../data/Projects';
import ProjectCard from './ProjectCard';

export default function ProjectList() {
  return (
    <section className="section" aria-labelledby="projects-heading">
      <div className="container">
        <header className="mb-12 text-center">
          <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">PORTFOLIO</p>
          <h2 id="projects-heading" className="font-[VT323] text-4xl md:text-5xl glow glow-green">
            ALL PROJECTS
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-[var(--fg-muted)]">
            A collection of projects showcasing experience in software development, computer vision, and full-stack web applications.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}