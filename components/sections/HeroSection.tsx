import Link from 'next/link';
import { HeroMetricsCard } from './HeroMetricsCard';

export function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <p className="tagline">
            Turning financial data into clarity, control &amp; better business decisions.
          </p>
          <h1>
            Outsourced <span className="g">finance, accounting &amp; CFO support</span> for growing
            businesses.
          </h1>
          <p className="lede">
            We handle your bookkeeping, VAT and Corporate Tax, payroll and monthly reporting, and
            give you CFO-level advice, so you always know where the business stands and what to do
            next.
          </p>
          <div className="ctas">
            <a className="btn btn-ink" href="#quiz">
              Get my Free Finance Health Check{' '}
              <svg width="18" height="18" aria-hidden="true">
                <use href="#arr" />
              </svg>
            </a>
            <a className="btn btn-line" href="#services">
              View our services
            </a>
          </div>
          <nav className="svcrow" aria-label="Our services">
            <span className="svcrow-lbl">What we do</span>
            <Link href="/services/accounting-bookkeeping">Bookkeeping</Link>
            <Link href="/services/vat-compliance">VAT Compliance</Link>
            <Link href="/services/corporate-tax">Corporate Tax</Link>
            <Link href="/services/payroll-wps">Payroll &amp; WPS</Link>
            <Link href="/services/financial-reporting">Financial reporting</Link>
            <Link href="/services/cfo-advisory">CFO advisory</Link>
          </nav>
          <div className="trust">
            <span>
              <svg width="16" height="16" aria-hidden="true">
                <use href="#ok" />
              </svg>
              UAE-based
            </span>
            <span>
              <svg width="16" height="16" aria-hidden="true">
                <use href="#ok" />
              </svg>
              CFO Advisory
            </span>
            <span>
              <svg width="16" height="16" aria-hidden="true">
                <use href="#ok" />
              </svg>
              Business Insights
            </span>
          </div>
        </div>

        <HeroMetricsCard />
      </div>
    </section>
  );
}
