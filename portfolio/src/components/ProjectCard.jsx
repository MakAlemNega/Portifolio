import { Link } from "react-router";
function ProjectCard() {
  //   const projects = [
  //   {
  //     title: "Personal Portfolio Website",
  //     description:
  //       "A responsive portfolio website built with React to showcase my projects and skills.",
  //     technologies: ["React", "JavaScript", "CSS"],
  //     link: "#",
  //   },
  //   {
  //     title: "Task Management App",
  //     description:
  //       "A task management application that allows users to create, edit, and delete tasks.",
  //     technologies: ["React", "Node.js", "Express", "MongoDB"],
  //     link: "#",
  //   },
  // ];

  return (
    <div>
      <h2>Project Title</h2>
      <p>
        Project description goes here. This is a brief overview of the project,
        its features, and technologies used.
      </p>
      <Link to="#" className="text-blue-500 hover:underline">
        View Project
      </Link>
    </div>
  );
}

export default ProjectCard;
