import { Link } from "react-router-dom";

function AboutPreview() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-6 text-4xl font-bold">About Me</h2>

        <p className="mb-8 text-lg text-slate-400">
          I'm a Computer Science Graduate and software & web developer
          passionate about building impactful digital solutions. My interests
          include web development, software engineering, networking, and
          emerging AI technologies.
        </p>

        <Link
          to="/about"
          className="font-medium text-sky-500 hover:text-sky-400"
        >
          Learn More About Me →
        </Link>
      </div>
    </section>
  );
}

export default AboutPreview;
