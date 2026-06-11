import { Link } from "react-router-dom";
function ProjectCard({ title, description, technologies, github, demo }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:border-sky-500">
      <div className="flex h-48 items-center justify-center border-b border-slate-800 bg-slate-950 text-slate-600">
        Project Preview
      </div>

      <div className="p-6">
        <h2 className="mb-3 text-2xl font-semibold text-white">{title}</h2>

        <p className="mb-6 text-slate-400">{description}</p>

        <div className="mb-6 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1 text-sm text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          <Link
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium transition hover:border-sky-500 hover:text-sky-500"
          >
            GitHub
          </Link>

          <Link
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-600"
          >
            Live Demo
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
