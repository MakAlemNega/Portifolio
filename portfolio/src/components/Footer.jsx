export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-dim)] mt-auto" role="contentinfo">
      <div className="container py-8 flex flex-col items-center justify-between gap-4 text-center md:flex-row">
        <p className="text-sm text-[var(--fg-muted)]">
          © {year} Makbel Alemayehu. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm" role="list" aria-label="Social links">
          <a
            href="https://github.com/MakAlemNega"
            className="text-[var(--fg-muted)] hover:glow hover:glow-amber transition-colors"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            role="listitem"
          >
            GITHUB
          </a>

          <a
            href="https://www.linkedin.com/in/makbel-alemayehu-34a53440a/"
            className="text-[var(--fg-muted)] hover:glow hover:glow-amber transition-colors"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            role="listitem"
          >
            LINKEDIN
          </a>

          <a
            href="mailto:makalemnega777@gmail.com"
            className="text-[var(--fg-muted)] hover:glow hover:glow-amber transition-colors"
            aria-label="Email"
            role="listitem"
          >
            EMAIL
          </a>
        </div>
      </div>
    </footer>
  );
}