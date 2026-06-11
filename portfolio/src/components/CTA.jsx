import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="py-20">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">
        <h2 className="mb-6 text-4xl font-bold">
          Interested in Working Together?
        </h2>

        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-400">
          Whether you have a project, internship opportunity, freelance work, or
          simply want to connect, I'd love to hear from you.
        </p>

        <Link
          to="/contacts"
          className="inline-block rounded-lg bg-sky-500 px-8 py-3 font-medium transition hover:bg-sky-600"
        >
          Get In Touch
        </Link>
      </div>
    </section>
  );
}

export default CTA;
