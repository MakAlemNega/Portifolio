import { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { personalInfo } from '../data/PersonalInfo';

export default function Hero() {
  const [bootComplete, setBootComplete] = useState(false);
  const [showCursor, setShowCursor] = useState(false);
  const nameRef = useRef(null);

  useEffect(() => {
    // Boot sequence: simulate terminal boot
    const lines = [
      { text: 'INITIALIZING SYSTEM...', delay: 100 },
      { text: 'LOADING KERNEL MODULES...', delay: 300 },
      { text: 'MOUNTING FILESYSTEMS...', delay: 500 },
      { text: 'STARTING NETWORK SERVICES...', delay: 700 },
      { text: 'AUTHENTICATION MODULE LOADED', delay: 900 },
      { text: '', delay: 1000 },
      { text: 'WELCOME TO MAKBEL.DEV', delay: 1200, highlight: true },
      { text: '', delay: 1300 },
    ];

    let totalDelay = 0;
    lines.forEach((line) => {
      totalDelay += line.delay;
      setTimeout(() => {
        // Could render boot lines here if we had a boot log component
      }, totalDelay);
    });

    // Main boot complete
    const bootTimer = setTimeout(() => {
      setBootComplete(true);
      // Start cursor blink after name types
      setTimeout(() => setShowCursor(true), 2000);
    }, 1500);

    return () => clearTimeout(bootTimer);
  }, []);

  const typedName = bootComplete ? personalInfo.name : '';

  return (
    <section className="min-h-screen flex items-center pt-20" aria-labelledby="hero-heading">
      <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="mb-6" aria-hidden="true">
            <span className="text-[var(--accent-secondary)] font-[VT323] text-lg tracking-widest">{'>'} SYSTEM ONLINE</span>
          </div>

          <h1
            id="hero-heading"
            className="mb-6 font-[VT323] text-5xl md:text-7xl lg:text-8xl leading-tight glow glow-green"
            style={{ letterSpacing: '0.02em' }}
          >
            HI, I'M{' '}
            <span
              ref={nameRef}
              className="glow glow-amber relative"
              style={{
                borderRight: showCursor ? '2px solid var(--accent-primary)' : 'none',
                animation: showCursor ? 'cursor-blink 1s infinite' : 'none',
              }}
            >
              {typedName}
            </span>
          </h1>

          <h2 className="mb-6 text-xl md:text-2xl text-[var(--fg-muted)] font-[IBM_Plex_Mono] font-normal tracking-wide">
            {personalInfo.title}
          </h2>

          <p className="mb-8 max-w-xl text-[var(--fg)] leading-relaxed">
            {personalInfo.tagline}
          </p>

          <div className="flex flex-wrap gap-4" role="group" aria-label="Primary actions">
            <NavLink
              to="/projects"
              className="inline-flex items-center justify-center px-8 py-3 font-[VT323] text-lg tracking-wider border-2 border-[var(--accent-primary)] glow glow-green hover:bg-[var(--accent-primary)] hover:text-[var(--bg)] hover:glow-none transition-all"
            >
              VIEW PROJECTS
            </NavLink>

            <NavLink
              to="/contacts"
              className="inline-flex items-center justify-center px-8 py-3 font-[VT323] text-lg tracking-wider border-2 border-[var(--accent-secondary)] text-[var(--accent-secondary)] glow glow-amber hover:bg-[var(--accent-secondary)] hover:text-[var(--bg)] hover:glow-none transition-all"
            >
              CONTACT
            </NavLink>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative h-96 w-96 max-h-[400px] max-w-[400px]">
            <div className="absolute inset-0 border-4 border-[var(--accent-primary)] rounded-[50%] opacity-20 animate-pulse" aria-hidden="true" />
            <div className="absolute inset-0 border-4 border-[var(--accent-secondary)] rounded-[50%] opacity-10 animate-pulse" style={{ animationDelay: '1s' }} aria-hidden="true" />
            <div className="relative h-full w-full overflow-hidden rounded-[50%] border-4 border-[var(--border)] bg-[var(--bg-elevated)]">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                className="h-full w-full object-cover mix-blend-luminosity opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/50 to-transparent pointer-events-none" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Scanline overlay for this section */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true" style={{
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
        opacity: 0.3,
      }} />
    </section>
  );
}