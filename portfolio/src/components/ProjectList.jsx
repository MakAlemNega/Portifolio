import ProjectCard from "./ProjectCard";

function ProjectList() {
  const projects = [
    {
      title: "Gas Station Finder",
      description:
        "Mobile application that helps users locate nearby gas stations and check fuel availability.",

      technologies: ["Flutter", "Firebase", "Mobile Development"],

      github: "#",
      demo: "#",
    },

    {
      title: "Parking Occupancy Detection",

      description:
        "Computer vision project designed to detect parking space occupancy in real time.",

      technologies: ["Python", "OpenCV", "Computer Vision"],

      github: "#",
      demo: "#",
    },

    {
      title: "Small Office Secure Network",

      description:
        "Designed and documented a secure network solution for a small office environment.",

      technologies: ["Networking", "Huawei", "Security"],

      github: "#",
      demo: "#",
    },
  ];

  return (
    <section className="py-20">
      <div className="mb-12 text-center">
        <p className="mb-2 font-medium text-sky-500">Portfolio</p>

        <h1 className="mb-4 text-5xl font-bold">My Projects</h1>

        <p className="mx-auto max-w-2xl text-lg text-slate-400">
          A collection of projects showcasing my experience in software
          development, networking, and problem solving.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
            github={project.github}
            demo={project.demo}
          />
        ))}
      </div>
    </section>
  );
}

export default ProjectList;
