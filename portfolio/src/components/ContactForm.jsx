import { useState } from 'react';
import { personalInfo } from '../data/PersonalInfo';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | copying | copied | error
  const [copiedField, setCopiedField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generateMailtoLink = () => {
    const { name, email, subject, message } = formData;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const params = new URLSearchParams({
      subject: subject || `Portfolio Contact from ${name}`,
      body,
    });
    return `mailto:${personalInfo.email}?${params.toString()}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }
    const mailtoLink = generateMailtoLink();
    window.location.href = mailtoLink;
    setStatus('copied');
    setTimeout(() => setStatus('idle'), 3000);
  };

  const copyToClipboard = async (field) => {
    const mailtoLink = generateMailtoLink();
    try {
      await navigator.clipboard.writeText(mailtoLink);
      setCopiedField(field);
      setStatus('copied');
      setTimeout(() => {
        setCopiedField(null);
        setStatus('idle');
      }, 2000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <section className="section" aria-labelledby="contact-form-heading">
      <div className="container">
        <header className="mb-12 text-center">
          <p className="mb-2 font-[VT323] text-lg text-[var(--accent-secondary)] tracking-widest">TRANSMISSION PROTOCOL</p>
          <h2 id="contact-form-heading" className="font-[VT323] text-4xl md:text-5xl glow glow-green">
            SEND MESSAGE
          </h2>
        </header>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="card space-y-6" noValidate>
            <div>
              <label htmlFor="name" className="font-[VT323] text-sm tracking-wider">
                NAME <span className="text-[var(--accent-primary)]" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="YOUR NAME"
                required
                aria-required="true"
                className="mt-2"
                autoComplete="name"
              />
            </div>

            <div>
              <label htmlFor="email" className="font-[VT323] text-sm tracking-wider">
                EMAIL <span className="text-[var(--accent-primary)]" aria-hidden="true">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="YOUR@EMAIL.COM"
                required
                aria-required="true"
                className="mt-2"
                autoComplete="email"
                aria-invalid={formData.email && !isValidEmail(formData.email)}
              />
            </div>

            <div>
              <label htmlFor="subject" className="font-[VT323] text-sm tracking-wider">
                SUBJECT
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="PROJECT INQUIRY / COLLABORATION / OTHER"
                className="mt-2"
              />
            </div>

            <div>
              <label htmlFor="message" className="font-[VT323] text-sm tracking-wider">
                MESSAGE <span className="text-[var(--accent-primary)]" aria-hidden="true">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="8"
                placeholder="DESCRIBE YOUR PROJECT, OPPORTUNITY, OR QUESTION..."
                required
                aria-required="true"
                className="mt-2 resize-y min-h-[160px]"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-[var(--border-dim)]">
              <button
                type="submit"
                className="flex-1"
                disabled={status === 'copied'}
              >
                {status === 'copied' ? (
                  <>
                    <span className="glow glow-green" aria-hidden="true">✓</span> SENT
                  </>
                ) : status === 'error' ? (
                  <>
                    <span className="glow" style={{ color: '#FF3B30' }} aria-hidden="true">✗</span> FAILED
                  </>
                ) : (
                  'TRANSMIT'
                )}
              </button>

              <button
                type="button"
                onClick={() => copyToClipboard('mailto')}
                className="flex-1 border-2 border-[var(--accent-secondary)] text-[var(--accent-secondary)] glow glow-amber hover:bg-[var(--accent-secondary)] hover:text-[var(--bg)] hover:glow-none transition-all"
                disabled={status === 'copied'}
              >
                {copiedField === 'mailto' ? (
                  <>
                    <span className="glow glow-amber" aria-hidden="true">✓</span> COPIED
                  </>
                ) : (
                  'COPY MAILTO'
                )}
              </button>
            </div>

            <p className="text-xs text-[var(--fg-muted)] text-center">
              OPENS DEFAULT MAIL CLIENT WITH PRE-FILLED MESSAGE
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}