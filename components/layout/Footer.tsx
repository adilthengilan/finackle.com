import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/config/site';

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div style={{ maxWidth: '360px' }}>
            <a className="brand" href="#top">
              <span className="logo-tile">
                <Image src={SITE_CONFIG.logoPath} alt="" width={21} height={30} />
              </span>
              {SITE_CONFIG.name}
            </a>
            <p style={{ marginTop: '14px', fontSize: '15px' }}>
              Turning financial data into clarity, control and better business decisions for growing
              UAE businesses.
            </p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '18px', alignItems: 'center' }}>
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
          <div className="fc">
            <div>
              <b>Explore</b>
              <a href="#quiz">Free Health Check</a>
              <a href="#services">Services</a>
              <a href="#who">Industries</a>
              <a href="#process">How it works</a>
              <a href="#about">About</a>
              <a href="#faq">FAQ</a>
            </div>
            <div>
              <b>Social</b>
              <a href={SITE_CONFIG.socials.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={SITE_CONFIG.socials.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href={SITE_CONFIG.socials.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </div>
            <div>
              <b>Contact</b>
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
              <a href={SITE_CONFIG.whatsappBaseUrl} target="_blank" rel="noopener noreferrer">
                {SITE_CONFIG.whatsappDisplay}
              </a>
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>
        </div>
        <div className="fb">
          <span>© 2026 {SITE_CONFIG.legalName} All rights reserved.</span>
          <span>Finance operations · Reporting · Compliance · CFO advisory</span>
        </div>
      </div>
    </footer>
  );
}
