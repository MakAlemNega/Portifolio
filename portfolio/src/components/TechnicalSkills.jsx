function TechnicalSkills() {
  const skills = [
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "Django",
    "SQL",
    "Git",
    "GitHub",
    "Networking",
    "Linux",
  ];

  return (
    <section className="py-20">
      <h2 className="mb-10 text-4xl font-bold">Technical Skills</h2>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="rounded-lg border border-slate-800 bg-slate-900 px-5 py-3 text-slate-300 transition hover:border-sky-500 hover:text-sky-500"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechnicalSkills;
