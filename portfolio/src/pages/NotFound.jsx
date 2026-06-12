import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center text-center">
      <p className="mb-2 text-sky-500 font-medium">404 Error</p>

      <h1 className="mb-4 text-7xl font-bold">Page Not Found</h1>

      <p className="mb-8 max-w-lg text-lg text-slate-400">
        The page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        to="/"
        className="rounded-lg bg-sky-500 px-6 py-3 font-medium transition hover:bg-sky-600"
      >
        Back to Home
      </Link>
    </section>
  );
}

export default NotFound;
