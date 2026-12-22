import { SITE_CONFIG } from '@/lib/config/site';

export function SamplePackSection() {
  return (
    <section className="s" style={{ paddingTop: '20px' }}>
      <div className="wrap pack">
        <div className="rv">
          <span className="lbl">See before you commit</span>
          <h2>What lands in your inbox every month.</h2>
          <p>
            A short management pack built on reconciled numbers. Every page ends with what it
            means for you and what we suggest next.
          </p>
          <ul>
            <li>
              <svg width="16" height="16" aria-hidden="true">
                <use href="#ok" />
              </svg>
              Profit &amp; loss with month-on-month commentary
            </li>
            <li>
              <svg width="16" height="16" aria-hidden="true">
                <use href="#ok" />
              </svg>
              13-week cash forecast and runway
            </li>
            <li>
              <svg width="16" height="16" aria-hidden="true">
                <use href="#ok" />
              </svg>
              KPIs for your business model
            </li>
            <li>
              <svg width="16" height="16" aria-hidden="true">
                <use href="#ok" />
              </svg>
              Compliance status and upcoming deadlines
            </li>
          </ul>
          <a
            className="btn btn-ink"
            href={`${SITE_CONFIG.whatsappBaseUrl}?text=Hello%20Finackle%2C%20please%20send%20me%20a%20sample%20monthly%20management%20pack.`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Request a sample report{' '}
            <svg width="18" height="18" aria-hidden="true">
              <use href="#arr" />
            </svg>
          </a>
        </div>
        <div className="pages rv" data-nosnippet="" aria-label="Illustration of three pages from a sample monthly pack">
          <div className="pg pg1">
            <div className="tiny">Page 3 · Cash · Sample</div>
            <h4>13-week forecast</h4>
            <div className="mini-b">
              <i style={{ height: '80%' }} />
              <i style={{ height: '72%' }} />
              <i style={{ height: '64%' }} />
              <i style={{ height: '52%' }} />
              <i className="lo" style={{ height: '30%' }} />
              <i className="lo" style={{ height: '26%' }} />
              <i style={{ height: '40%' }} />
              <i style={{ height: '56%' }} />
              <i style={{ height: '66%' }} />
            </div>
            <div className="note">Weeks 5–6 dip below your cash floor.</div>
          </div>
          <div className="pg pg2">
            <div className="tiny">Page 1 · Summary · Sample</div>
            <h4>September at a glance</h4>
            <div className="line">
              <span>Revenue</span>
              <b>
                312,450 <span className="up">+9%</span>
              </b>
            </div>
            <div className="line">
              <span>Gross margin</span>
              <b>
                42.0% <span className="dn">−0.8</span>
              </b>
            </div>
            <div className="line">
              <span>Net profit</span>
              <b>44,379</b>
            </div>
            <div className="line">
              <span>Cash runway</span>
              <b>4.2 mo</b>
            </div>
            <div className="note">Delivery-app fees rose 18%. Review pricing on top 10 items.</div>
          </div>
          <div className="pg pg3">
            <div className="tiny">Page 4 · Compliance · Sample</div>
            <h4>Upcoming</h4>
            <div className="line">
              <span>VAT return</span>
              <span className="st">Prepared</span>
            </div>
            <div className="line">
              <span>Corporate Tax</span>
              <span className="st">Scheduled</span>
            </div>
            <div className="line">
              <span>WPS payroll</span>
              <span className="st">On track</span>
            </div>
            <div className="line">
              <span>Receipts</span>
              <span className="st w">2 missing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
