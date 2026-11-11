import { personalInfo } from '../data/PersonalInfo';

export default function PersonalInfo() {
  return (
    <section className="section" aria-labelledby="personal-heading">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <header className="mb-12 text-center">
            <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">USER PROFILE</p>
            <h2 id="personal-heading" className="font-[VT323] text-4xl md:text-5xl glow glow-green">
              ABOUT ME
            </h2>
          </header>

          <div className="card">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <div className="aspect-square max-w-xs mx-auto md:mx-0 overflow-hidden rounded-[50%] border-4 border-[var(--border)] bg-[var(--bg-elevated)]">
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="h-full w-full object-cover mix-blend-luminosity opacity-80"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <p className="mb-6 text-[var(--fg)] leading-relaxed">
                  {personalInfo.bio.split('\n\n')[0]}
                </p>
                <p className="mb-6 text-[var(--fg-muted)] leading-relaxed">
                  {personalInfo.bio.split('\n\n')[1]}
                </p>
                <p className="text-[var(--fg-muted)] leading-relaxed">
                  {personalInfo.bio.split('\n\n')[2]}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="card text-center">
              <p className="font-[VT323] text-3xl glow glow-green">{personalInfo.email.split('@')[0]}</p>
              <p className="text-sm text-[var(--fg-muted)]">EMAIL</p>
            </div>
            <div className="card text-center">
              <p className="font-[VT323] text-3xl glow glow-amber">GITHUB</p>
              <p className="text-sm text-[var(--fg-muted)]">MAKALEMNEGA</p>
            </div>
            <div className="card text-center">
              <p className="font-[VT323] text-3xl glow glow-green">LOCATION</p>
              <p className="text-sm text-[var(--fg-muted)]">{personalInfo.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}