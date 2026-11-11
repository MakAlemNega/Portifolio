import { NavLink } from 'react-router-dom';
import { personalInfo } from '../data/PersonalInfo';

export default function AboutPreview() {
  return (
    <section className="section" aria-labelledby="about-preview-heading">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center card">
          <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">USER PROFILE</p>
          <h2 id="about-preview-heading" className="mb-6 font-[VT323] text-4xl md:text-5xl glow glow-green">
            ABOUT
          </h2>

          <p className="mb-6 text-[var(--fg)] leading-relaxed text-left">
            {personalInfo.bio.split('\n\n')[0]}
          </p>

          <p className="mb-8 text-[var(--fg-muted)] leading-relaxed text-left">
            {personalInfo.bio.split('\n\n')[1]}
          </p>

          <NavLink
            to="/about"
            className="inline-flex items-center gap-2 font-[VT323] text-lg tracking-wider border-2 border-[var(--accent-primary)] glow glow-green hover:bg-[var(--accent-primary)] hover:text-[var(--bg)] hover:glow-none transition-all px-8 py-3"
          >
            READ FULL PROFILE
            <span aria-hidden="true">→</span>
          </NavLink>
        </div>
      </div>
    </section>
  );
}