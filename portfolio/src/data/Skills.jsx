function Skills() {
  const skills = [
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "HTML",
    "CSS",
    "SQL",
    "Git",
  ];

  return (
    <section className="py-20">
      <h2 className="mb-10 text-center text-4xl font-bold">Technical Skills</h2>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-slate-800 bg-slate-900 px-5 py-3 text-slate-300 transition hover:border-sky-500 hover:text-sky-500"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;
