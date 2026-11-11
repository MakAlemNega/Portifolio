import { NavLink } from 'react-router-dom';

export default function Navigation() {
  const navItems = [
    { path: '/', label: 'HOME' },
    { path: '/about', label: 'ABOUT' },
    { path: '/projects', label: 'PROJECTS' },
    { path: '/contacts', label: 'CONTACT' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border-dim)] bg-[var(--bg-elevated)]/95 backdrop-blur-sm">
      <nav className="container flex items-center justify-between py-4" role="navigation" aria-label="Main navigation">
        <NavLink
          to="/"
          className="font-[VT323] text-2xl tracking-wider glow glow-green"
          aria-label="Makbel Alemayehu — Home"
        >
          MAKBEL.DEV
        </NavLink>

        <ul className="flex items-center gap-8" role="menubar">
          {navItems.map((item) => (
            <li key={item.path} role="none">
              <NavLink
                to={item.path}
                role="menuitem"
                className={({ isActive }) =>
                  `font-[VT323] text-lg tracking-wider transition-colors ${
                    isActive
                      ? 'glow glow-green'
                      : 'text-[var(--fg-muted)] hover:glow hover:glow-amber'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}