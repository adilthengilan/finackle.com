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
            <a href="#services">Bookkeeping</a>
            <a href="#services">VAT &amp; Corporate Tax</a>
            <a href="#services">Payroll &amp; WPS</a>
            <a href="#services">Financial reporting</a>
            <a href="#services">CFO advisory</a>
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
