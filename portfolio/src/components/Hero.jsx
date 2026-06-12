import { Link } from "react-router-dom";
import ProfilePicture from "../assets/B&W Profile.jpg";
function Hero() {
  return (
    <section className="flex min-h-[85vh] items-center py-20">
      <div className="grid w-full gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-4 text-sky-500 font-medium">
            Welcome to my portfolio
          </p>

          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            Hi, I'm
            <span className="text-sky-500"> Makbel Alemayehu</span>
          </h1>

          <h2 className="mb-6 text-2xl text-slate-300">
            Web Developer, Software Developer & AI Enthusiast
          </h2>

          <p className="mb-4 max-w-xl text-lg text-slate-400">
            I build web applications, software systems, and digital solutions
            that solve real-world problems.
          </p>

          <p className="mb-8 max-w-xl text-lg text-slate-400">
            Passionate about software engineering, modern web technologies,
            problem-solving, and creating meaningful user experiences.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="rounded-lg bg-sky-500 px-6 py-3 font-medium transition hover:bg-sky-600"
            >
              View Projects
            </Link>

            <Link
              to="/contacts"
              className="rounded-lg border border-slate-700 px-6 py-3 font-medium transition hover:border-sky-500 hover:text-sky-500"
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="h-90 w-90 overflow-hidden rounded-full border-5 border-slate-700">
            <img src={ProfilePicture} alt="Description of image" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
