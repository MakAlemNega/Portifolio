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
              href="https://github.com/MakAlemNega"
              className="text-slate-400 transition hover:text-sky-500"
              target="_blank"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/makbel-alemayehu-34a53440a/"
              className="text-slate-400 transition hover:text-sky-500"
              target="_blank"
            >
              LinkedIn
            </a>

            <a
              href="mailto:makalemnega777@gmail.com"
              className="text-slate-400 transition hover:text-sky-500"
              target="_blank"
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
