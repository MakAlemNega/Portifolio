import { NavLink } from 'react-router-dom';

function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6" aria-labelledby="notfound-heading">
      <div className="text-center card max-w-md">
        <p className="mb-2 font-[VT323] text-6xl text-[var(--accent-primary)] glow glow-green" aria-hidden="true">
          404
        </p>

        <h1 id="notfound-heading" className="mb-4 font-[VT323] text-4xl md:text-5xl glow glow-green">
          ENDPOINT NOT FOUND
        </h1>

        <p className="mb-8 text-[var(--fg-muted)]">
          The requested resource does not exist or may have been relocated.
        </p>

        <NavLink
          to="/"
          className="inline-flex items-center gap-2 px-8 py-3 font-[VT323] text-lg tracking-wider border-2 border-[var(--accent-primary)] glow glow-green hover:bg-[var(--accent-primary)] hover:text-[var(--bg)] hover:glow-none transition-all"
        >
          RETURN TO HOME
          <span aria-hidden="true">→</span>
        </NavLink>
      </div>
    </section>
  );
}

export default NotFound;