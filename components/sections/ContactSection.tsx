import { ContactForm } from '@/components/forms/ContactForm';
import { SITE_CONFIG } from '@/lib/config/site';

export function ContactSection() {
  return (
    <section className="s final" id="start">
      <div className="wrap fwrap">
        <div>
          <span className="lbl">Your next step</span>
          <h2>Book your free 30-minute Finance Health Review.</h2>
          <p className="intro">
            A straightforward conversation about how your finance is working today, and where more
            clarity and control could help.
          </p>
          <ul className="inc">
            <li>
              <svg width="16" height="16" aria-hidden="true">
                <use href="#ok" />
              </svg>
              30-minute call with a qualified finance professional
            </li>
            <li>
              <svg width="16" height="16" aria-hidden="true">
                <use href="#ok" />
              </svg>
              Review of your books, reporting and compliance
            </li>
            <li>
              <svg width="16" height="16" aria-hidden="true">
                <use href="#ok" />
              </svg>
              Written summary of gaps and quick wins
            </li>
          </ul>
          <div className="reach">
            <div>
              <span>
                <small>WhatsApp / phone</small>
                <a
                  href={SITE_CONFIG.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <b>{SITE_CONFIG.whatsappDisplay}</b>
                </a>
              </span>
            </div>
            <div>
              <span>
                <small>Email</small>
                <a href={`mailto:${SITE_CONFIG.email}`} style={{ textDecoration: 'none' }}>
                  <b>{SITE_CONFIG.email}</b>
                </a>
              </span>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <span>
                <small>Office</small>
                <b>
                  {SITE_CONFIG.legalName} — {SITE_CONFIG.location}
                </b>
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '16px' }}>
            <span style={{ fontSize: '13px', color: 'var(--on-ink-muted)', fontWeight: 600 }}>
              Follow us:
            </span>
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="Finackle on LinkedIn"
              title="LinkedIn"
            >
              <svg width="18" height="18" aria-hidden="true">
                <use href="#li" />
              </svg>
            </a>
            <a
              href={SITE_CONFIG.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="Finackle on Facebook"
              title="Facebook"
            >
              <svg width="18" height="18" aria-hidden="true">
                <use href="#fb" />
              </svg>
            </a>
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="Finackle on Instagram"
              title="Instagram"
            >
              <svg width="18" height="18" aria-hidden="true">
                <use href="#ig" />
              </svg>
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
