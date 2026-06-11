import { Link } from "react-router-dom";

function Navigation() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-bold tracking-wide text-sky-500">
          Makbel.dev
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="text-slate-300 transition hover:text-sky-500">
            Home
          </Link>

          <Link
            to="/about"
            className="text-slate-300 transition hover:text-sky-500"
          >
            About
          </Link>

          <Link
            to="/projects"
            className="text-slate-300 transition hover:text-sky-500"
          >
            Projects
          </Link>

          <Link
            to="/contacts"
            className="text-slate-300 transition hover:text-sky-500"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navigation;
