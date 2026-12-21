'use client';

import { useEffect, useRef, useState } from 'react';

const STEPS_DATA = [
  {
    title: 'Bookkeeping',
    short: 'Clean, reconciled books every month',
    badge: 'Step 1 of 4 · Bookkeeping',
    heading: 'We bring every source into one place.',
    desc: 'Bank feeds, sales channels, supplier bills, payroll and receipts are connected and recorded consistently, so nothing lives in a side spreadsheet.',
    bullets: [
      'Bank and card feeds reconciled',
      'Sales and marketplace data matched',
      'One chart of accounts for the business',
    ],
    docTitle: 'Sources connected',
    docContent: (
      <div className="src">
        <div>
          Bank accounts <span className="st">Linked</span>
        </div>
        <div>
          Sales / POS <span className="st">Linked</span>
        </div>
        <div>
          Marketplace payouts <span className="st">Linked</span>
        </div>
        <div>
          Supplier bills <span className="st">Linked</span>
        </div>
        <div>
          Payroll / WPS <span className="st">Linked</span>
        </div>
        <div>
          Receipts <small>2 missing</small>
        </div>
      </div>
    ),
  },
  {
    title: 'Reporting',
    short: 'Monthly reports and cash visibility',
    badge: 'Step 2 of 4 · Reporting',
    heading: 'Accurate reports that tell a clear story.',
    desc: 'A monthly management pack built on reconciled numbers, with profitability, cash flow and KPIs explained in plain language.',
    bullets: [
      'Monthly P&L, balance sheet and cash flow',
      'Profit by product, branch or channel',
      '13-week cash forecast',
    ],
    docTitle: 'Management P&L · September',
    docContent: (
      <table className="tbl">
        <thead>
          <tr>
            <th>Line</th>
            <th className="r">Actual</th>
            <th className="r">vs Aug</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Revenue</td>
            <td className="r">312,450</td>
            <td className="r up">+9.0%</td>
          </tr>
          <tr>
            <td>Gross profit</td>
            <td className="r">131,229</td>
            <td className="r up">+6.2%</td>
          </tr>
          <tr>
            <td>Operating costs</td>
            <td className="r">−86,850</td>
            <td className="r dn">+11.4%</td>
          </tr>
          <tr className="tot">
            <td>Net profit</td>
            <td className="r">44,379</td>
            <td className="r dn">−1.1 pts</td>
          </tr>
        </tbody>
      </table>
    ),
  },
  {
    title: 'Compliance',
    short: 'VAT, Corporate Tax and controls',
    badge: 'Step 3 of 4 · Compliance',
    heading: 'Controls and compliance that protect the business.',
    desc: 'Approval limits, regular reconciliations, a documented close and a compliance calendar, so errors, leakage and penalties are caught before they cost you.',
    bullets: [
      'Approval matrix and segregation of duties',
      'VAT and Corporate Tax prepared ahead of time',
      'Audit-ready records every month',
    ],
    docTitle: 'Control & compliance status',
    docContent: (
      <table className="tbl">
        <thead>
          <tr>
            <th>Item</th>
            <th>When</th>
            <th className="r">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Bank reconciliation</td>
            <td>Weekly</td>
            <td className="r">
              <span className="st">On track</span>
            </td>
          </tr>
          <tr>
            <td>Spend approvals</td>
            <td>Ongoing</td>
            <td className="r">
              <span className="st">Active</span>
            </td>
          </tr>
          <tr>
            <td>VAT return</td>
            <td>28 days after period end</td>
            <td className="r">
              <span className="st">Prepared</span>
            </td>
          </tr>
          <tr>
            <td>Corporate Tax return</td>
            <td>Within 9 months of year-end</td>
            <td className="r">
              <span className="st">Scheduled</span>
            </td>
          </tr>
        </tbody>
      </table>
    ),
  },
  {
    title: 'CFO advice',
    short: 'Planning and decisions with a senior view',
    badge: 'Step 4 of 4 · CFO advice',
    heading: 'Better decisions, made with confidence.',
    desc: 'With reliable numbers in place, we help you plan: pricing, hiring, expansion, stock and cost changes, tested against your real cash position.',
    bullets: [
      'Budgets, forecasts and scenarios',
      'Pricing and margin reviews',
      'A clear “can we afford it?” answer',
    ],
    docTitle: 'Scenario: hire two people',
    docContent: (
      <table className="tbl">
        <thead>
          <tr>
            <th>Scenario</th>
            <th className="r">Runway</th>
            <th className="r">View</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Current plan</td>
            <td className="r">4.2 mo</td>
            <td className="r">
              <span className="st">Comfortable</span>
            </td>
          </tr>
          <tr>
            <td>+1 hire</td>
            <td className="r">3.5 mo</td>
            <td className="r">
              <span className="st">Fine</span>
            </td>
          </tr>
          <tr>
            <td>+2 hires</td>
            <td className="r">2.7 mo</td>
            <td className="r">
              <span className="st w">Fix collections first</span>
            </td>
          </tr>
        </tbody>
      </table>
    ),
  },
];

export function HowWeHelpSection() {
  const [activeStep, setActiveStep] = useState(0);
  const autoPlayRef = useRef(true);

  useEffect(() => {
    const timer = setInterval(() => {
      if (autoPlayRef.current) {
        setActiveStep((prev) => (prev + 1) % 4);
      }
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="s flow-wrap" id="how">
      <div className="wrap">
        <div className="sh">
          <div>
            <span className="lbl">How we help</span>
            <h2>From clean books to confident decisions.</h2>
          </div>
          <p>
            Four services that build on each other: bookkeeping, reporting, compliance and CFO
            advice. Select each step to see what you get.
          </p>
        </div>

        <div className="flow" role="tablist" aria-label="Our four services" id="flow">
          <span className="fillbar" style={{ width: `${(activeStep / 3) * 76}%` }} />
          {STEPS_DATA.map((st, i) => (
            <button
              key={st.title}
              type="button"
              className={`node ${i < activeStep ? 'done' : ''}`}
              role="tab"
              aria-selected={activeStep === i}
              tabIndex={activeStep === i ? 0 : -1}
              onClick={() => {
                autoPlayRef.current = false;
                setActiveStep(i);
              }}
            >
              <span className="ring">
                {i === 0 && (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <ellipse cx="12" cy="5" rx="8" ry="3" />
                    <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
                    <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
                  </svg>
                )}
                {i === 1 && (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                )}
                {i === 2 && (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                )}
                {i === 3 && (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 17 9 11l4 4 8-8" />
                    <path d="M15 7h6v6" />
                  </svg>
                )}
              </span>
              <b>{st.title}</b>
              <small>{st.short}</small>
            </button>
          ))}
        </div>

        <div className="fpane">
          <div>
            <div className="tiny" style={{ color: 'var(--green-hi)' }}>
              {STEPS_DATA[activeStep].badge}
            </div>
            <h3 style={{ marginTop: '10px' }}>{STEPS_DATA[activeStep].heading}</h3>
            <p className="fp">{STEPS_DATA[activeStep].desc}</p>
            <ul>
              {STEPS_DATA[activeStep].bullets.map((b) => (
                <li key={b}>
                  <svg width="14" height="14" aria-hidden="true">
                    <use href="#ok" />
                  </svg>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="doc">
            <div className="doc-h">
              <b>{STEPS_DATA[activeStep].docTitle}</b>
              <span className="st">Sample</span>
            </div>
            {STEPS_DATA[activeStep].docContent}
          </div>
        </div>
      </div>
    </section>
  );
}
