import { NavLink } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="section" aria-labelledby="cta-heading">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center card relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/5 via-transparent to-[var(--accent-secondary)]/5" aria-hidden="true" />
          <div className="relative p-8 md:p-12">
            <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">COLLABORATION REQUEST</p>
            <h2 id="cta-heading" className="mb-6 font-[VT323] text-4xl md:text-5xl glow glow-green">
              WORK TOGETHER
            </h2>

            <p className="mb-8 text-[var(--fg)] leading-relaxed">
              Whether you have a project, internship opportunity, freelance work, or simply want to connect, I'd love to hear from you.
            </p>

            <NavLink
              to="/contacts"
              className="inline-flex items-center justify-center px-8 py-3 font-[VT323] text-lg tracking-wider border-2 border-[var(--accent-primary)] glow glow-green hover:bg-[var(--accent-primary)] hover:text-[var(--bg)] hover:glow-none transition-all"
            >
              INITIATE CONTACT
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
}