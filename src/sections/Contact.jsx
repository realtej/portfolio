import { useState } from 'react';
import { DownloadIcon, MailIcon } from '../components/Icons';
import { SectionHeading } from '../components/SectionHeading';
import { SocialLinks } from '../components/SocialLinks';

const CONTACT_EMAIL = 'sarthakbhujbal@gmail.com';

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [draftPrepared, setDraftPrepared] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (draftPrepared) setDraftPrepared(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio inquiry from ${formState.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setDraftPrepared(true);
  };

  return (
    <section id="contact" className="section" aria-label="Contact">
      <div className="container">
        <SectionHeading
          index="07 // CONTACT"
          title="Connect &amp; Collaborate"
          subtitle="Reach out for project discussions, internships, or technical conversations."
        />

        <div className="contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div className="panel">
              <h3 className="panel__title">Direct Channels</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '14px' }}>
                Based in Pune, India. Best reached via email or GitHub.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="btn"
                style={{ marginBottom: '16px', width: 'fit-content' }}
              >
                <MailIcon size={15} />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <SocialLinks />
            </div>

            <div className="panel">
              <h3 className="panel__title">Resume (PDF)</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '14px' }}>
                Downloadable resume slot is wired to{' '}
                <code>/resume/Sarthak-Bhujbal-Resume.pdf</code>. Add your exported PDF there before
                publishing.
              </p>
              <a
                href="/resume/Sarthak-Bhujbal-Resume.pdf"
                download="Sarthak-Bhujbal-Resume.pdf"
                className="btn btn--ghost"
              >
                <DownloadIcon size={15} />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                value={formState.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                value={formState.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Project, collaboration, or hello"
                value={formState.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Write your message..."
                value={formState.message}
                onChange={handleChange}
              />
            </div>

            <div className="form-note">
              No third-party form backend is configured yet. Submitting opens your default email
              client with a pre-filled draft to <code>{CONTACT_EMAIL}</code>.
            </div>

            {draftPrepared && (
              <p className="mono" style={{ fontSize: '0.8rem', color: 'var(--status-active)' }}>
                Email draft opened in your mail client.
              </p>
            )}

            <button type="submit" className="btn btn--primary" style={{ alignSelf: 'flex-start' }}>
              <MailIcon size={15} />
              <span>Compose Email Draft</span>
            </button>
          </form>
        </div>

        <div className="sticker-strip" aria-label="Sticker Archive Accent">
          <div>
            <p className="eyebrow">Sticker Archive</p>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Carried over from my GitHub profile identity.
            </p>
          </div>
          <img
            src="/stickers/sticker-deck.svg"
            alt="REALTEJ sticker deck"
            className="sticker-strip__img"
          />
        </div>
      </div>
    </section>
  );
}
