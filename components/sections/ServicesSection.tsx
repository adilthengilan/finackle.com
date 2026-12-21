import Link from 'next/link';

export function ServicesSection() {
  return (
    <section className="s" id="services" style={{ paddingTop: '40px' }}>
      <div className="wrap">
        <div className="sh">
          <div>
            <span className="lbl">Services</span>
            <h2>Everything your finance function needs.</h2>
          </div>
          <p>
            Bookkeeping, tax, payroll, reporting and CFO advice for UAE businesses. Choose one
            service or hand us the whole finance function.
          </p>
        </div>
        <div className="svcs">
          <Link className="svc rv" href="/services/accounting-bookkeeping">
            <span className="si">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" />
                <path d="M8 7h6M8 11h6" />
              </svg>
            </span>
            <h3>Accounting &amp; bookkeeping</h3>
            <p>
              Accurate records, reconciliations, payables, receivables and a dependable month-end
              close.
            </p>
            <span className="go">
              Explore service{' '}
              <svg width="16" height="16" aria-hidden="true">
                <use href="#arr" />
              </svg>
            </span>
          </Link>

          <Link className="svc rv" href="/services/financial-reporting">
            <span className="si">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
              </svg>
            </span>
            <h3>Financial reporting</h3>
            <p>P&amp;L, balance sheet, cash flow and KPIs with commentary you can act on.</p>
            <span className="go">
              Explore service{' '}
              <svg width="16" height="16" aria-hidden="true">
                <use href="#arr" />
              </svg>
            </span>
          </Link>

          <Link className="svc rv" href="/services/cfo-advisory">
            <span className="si">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" />
              </svg>
            </span>
            <h3>CFO advisory</h3>
            <p>
              Budgets, forecasts, pricing and margin reviews, plus a senior view on big decisions.
            </p>
            <span className="go">
              Explore service{' '}
              <svg width="16" height="16" aria-hidden="true">
                <use href="#arr" />
              </svg>
            </span>
          </Link>

          <Link className="svc rv" href="/services/vat-compliance">
            <span className="si">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 19 19 5" />
                <circle cx="7" cy="7" r="2.5" />
                <circle cx="17" cy="17" r="2.5" />
              </svg>
            </span>
            <h3>VAT compliance</h3>
            <p>
              VAT registration support, return preparation and record reviews to keep you compliant.
            </p>
            <span className="go">
              Explore service{' '}
              <svg width="16" height="16" aria-hidden="true">
                <use href="#arr" />
              </svg>
            </span>
          </Link>

          <Link className="svc rv" href="/services/corporate-tax">
            <span className="si">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7z" />
              </svg>
            </span>
            <h3>Corporate Tax</h3>
            <p>Registration, computations and filing support shaped around your UAE structure.</p>
            <span className="go">
              Explore service{' '}
              <svg width="16" height="16" aria-hidden="true">
                <use href="#arr" />
              </svg>
            </span>
          </Link>

          <Link className="svc rv" href="/services/payroll-wps">
            <span className="si">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="6" width="18" height="13" rx="2" />
                <path d="M3 10h18M7 15h4" />
              </svg>
            </span>
            <h3>Payroll &amp; WPS</h3>
            <p>Payroll processing, payslips, WPS support and end-of-service calculations.</p>
            <span className="go">
              Explore service{' '}
              <svg width="16" height="16" aria-hidden="true">
                <use href="#arr" />
              </svg>
            </span>
          </Link>

          <Link className="svc rv" href="/services/cash-flow-budgeting">
            <span className="si">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 17 9 11l4 4 8-8" />
                <path d="M15 7h6v6" />
              </svg>
            </span>
            <h3>Cash flow &amp; budgeting</h3>
            <p>Rolling forecasts and budgets that show liquidity ahead of time.</p>
            <span className="go">
              Explore service{' '}
              <svg width="16" height="16" aria-hidden="true">
                <use href="#arr" />
              </svg>
            </span>
          </Link>

          <Link className="svc rv hl" href="/services/finance-systems-controls">
            <span className="si">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <path d="M14 17.5h7M17.5 14v7" />
              </svg>
            </span>
            <h3>Finance systems &amp; controls</h3>
            <p>System set-up, automation, approval workflows and a documented close.</p>
            <span className="go">
              Explore service{' '}
              <svg width="16" height="16" aria-hidden="true">
                <use href="#arr" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
