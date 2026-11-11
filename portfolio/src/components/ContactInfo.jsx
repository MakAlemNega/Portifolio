import { personalInfo } from '../data/PersonalInfo';

export default function ContactInfo() {
  const contacts = [
    {
      label: 'EMAIL',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: 'MAIL',
    },
    {
      label: 'GITHUB',
      value: 'MAKALEMNEGA',
      href: personalInfo.github,
      icon: 'GITHUB',
      external: true,
    },
    {
      label: 'LINKEDIN',
      value: 'MAKBEL-ALEMAYEHU',
      href: personalInfo.linkedin,
      icon: 'LINKEDIN',
      external: true,
    },
    {
      label: 'LOCATION',
      value: personalInfo.location,
      href: null,
      icon: 'LOCATION',
    },
  ];

  return (
    <section className="section" aria-labelledby="contact-info-heading">
      <div className="container">
        <header className="mb-12 text-center">
          <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">CONNECTION ENDPOINTS</p>
          <h2 id="contact-info-heading" className="font-[VT323] text-4xl md:text-5xl glow glow-green">
            CONTACT
          </h2>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          {contacts.map((contact) => (
            <div key={contact.label} className="card text-center group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/5 via-transparent to-[var(--accent-secondary)]/5 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              <div className="relative p-6">
                <p className="mb-2 font-[VT323] text-xs text-[var(--accent-secondary)] tracking-widest">
                  {contact.icon}
                </p>
                {contact.href ? (
                  <a
                    href={contact.href}
                    className="font-[VT323] text-lg tracking-wide glow glow-green hover:glow-amber hover:text-[var(--accent-secondary)] transition-all"
                    target={contact.external ? '_blank' : undefined}
                    rel={contact.external ? 'noopener noreferrer' : undefined}
                  >
                    {contact.value}
                  </a>
                ) : (
                  <p className="font-[VT323] text-lg tracking-wide text-[var(--fg)]">
                    {contact.value}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}