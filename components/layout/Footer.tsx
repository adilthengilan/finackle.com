import Image from 'next/image';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config/site';
import { INSIGHTS_ARTICLES } from '@/lib/data/insights-articles';
import { SERVICES_DATA } from '@/lib/data/services-data';

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div style={{ maxWidth: '340px' }}>
            <Link className="brand" href="/">
              <span className="logo-tile">
                <Image src={SITE_CONFIG.logoPath} alt="" width={21} height={30} />
              </span>
              {SITE_CONFIG.name}
            </Link>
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
          <div className="fc" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '28px' }}>
            <div>
              <b>Services</b>
              {SERVICES_DATA.map((svc) => (
                <Link key={svc.slug} href={`/services/${svc.slug}`}>
                  {svc.title}
                </Link>
              ))}
            </div>
            <div>
              <b>Insights</b>
              <Link href="/insights">All Finance Insights</Link>
              {INSIGHTS_ARTICLES.map((article) => (
                <Link key={article.slug} href={`/insights/${article.slug}`}>
                  {article.title.split(':')[0]}
                </Link>
              ))}
            </div>
            <div>
              <b>Explore</b>
              <Link href="/#quiz">Free Health Check</Link>
              <Link href="/services">All Services</Link>
              <Link href="/industries">Industries</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/about">About</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <b>Contact</b>
              <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{SITE_CONFIG.legalName}</span>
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
