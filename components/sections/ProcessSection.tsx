export function ProcessSection() {
  return (
    <section className="s proc" id="process">
      <div className="wrap">
        <div className="sh">
          <div>
            <span className="lbl">How it starts</span>
            <h2>Clear steps, clear timelines.</h2>
          </div>
          <p>No long onboarding. You see value from the first conversation.</p>
        </div>
        <div className="steps">
          <div className="step rv">
            <span className="wk">Week 1 · Free</span>
            <h3>Free Finance Health Check &amp; Review</h3>
            <p>
              Take the 10-question Health Check for your personalised report, then a 30-minute
              review call where we go through your books, systems and reporting and share a written
              summary of gaps, risks and quick wins.
            </p>
          </div>
          <div className="step rv">
            <span className="wk">Weeks 2–4</span>
            <h3>Clean-up &amp; set-up</h3>
            <p>
              Reconcile what’s there, structure the chart of accounts, connect bank and sales
              channels, set controls and the close calendar.
            </p>
          </div>
          <div className="step dark rv">
            <span className="wk">Every month</span>
            <h3>Your finance rhythm</h3>
            <p>
              Books closed on schedule, management pack delivered, a review call, and compliance
              prepared ahead of deadlines.
            </p>
          </div>
        </div>
        <div className="need rv">
          <b>What we need from you:</b>
          <span>
            <svg width="16" height="16" aria-hidden="true">
              <use href="#ok" />
            </svg>
            Bank statements or read-only access
          </span>
          <span>
            <svg width="16" height="16" aria-hidden="true">
              <use href="#ok" />
            </svg>
            Sales and invoice data
          </span>
          <span>
            <svg width="16" height="16" aria-hidden="true">
              <use href="#ok" />
            </svg>
            Receipts and bills
          </span>
          <span>
            <svg width="16" height="16" aria-hidden="true">
              <use href="#ok" />
            </svg>
            30 minutes a month
          </span>
        </div>
      </div>
    </section>
  );
}
