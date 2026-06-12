import { Link } from "react-router-dom";

function FeaturedProjects() {
  const projects = [
    {
      title: "Gas Station Finder",
      description:
        "A mobile solution for locating nearby gas stations and fuel availability.",
    },
    {
      title: "Parking Occupancy Detection",
      description:
        "Computer vision system for monitoring parking space availability.",
    },
    {
      title: "A Digital Wedding Invitation Platform",
      description:
        "A web application for creating and managing digital wedding invitations.",
    },
  ];

  return (
    <section className="py-20">
      <h2 className="mb-12 text-center text-4xl font-bold">
        Featured Projects
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-sky-500"
          >
            <h3 className="mb-4 text-xl font-semibold">{project.title}</h3>

            <p className="mb-6 text-slate-400">{project.description}</p>

            <Link
              to="/projects"
              className="font-medium text-sky-500 hover:text-sky-400"
            >
              Learn More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProjects;
