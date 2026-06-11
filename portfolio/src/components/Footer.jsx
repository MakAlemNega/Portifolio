function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-20">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Makbel Alemayehu. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-slate-400 transition hover:text-sky-500"
            >
              GitHub
            </a>

            <a
              href="#"
              className="text-slate-400 transition hover:text-sky-500"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="text-slate-400 transition hover:text-sky-500"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
