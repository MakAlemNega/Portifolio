function ContactInfo() {
  return (
    <section className="py-20">
      <div className="mb-12">
        <p className="mb-2 font-medium text-sky-500">Let's Connect</p>

        <h1 className="mb-4 text-5xl font-bold">Contact Me</h1>

        <p className="max-w-2xl text-lg text-slate-400">
          Whether you're looking for a developer, want to discuss a project, or
          simply connect, I'd be happy to hear from you.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-2 text-xl font-semibold">Email</h3>

          <p className="text-slate-400">your.email@example.com</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-2 text-xl font-semibold">LinkedIn</h3>

          <p className="text-slate-400">linkedin.com/in/yourprofile</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-2 text-xl font-semibold">GitHub</h3>

          <p className="text-slate-400">github.com/yourusername</p>
        </div>
      </div>
    </section>
  );
}

export default ContactInfo;
