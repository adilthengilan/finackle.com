export function ChallengeSection() {
  return (
    <section className="s" id="challenge">
      <div className="wrap">
        <div className="sh">
          <div>
            <span className="lbl">The challenge</span>
            <h2>
              Growing businesses rarely lack data. They lack <span className="g">clarity</span>.
            </h2>
          </div>
          <p>
            Financial information is fragmented, processes are manual, and there is limited
            visibility into profitability, cash flow and performance. Without reliable reporting and
            structured systems, confident decisions get harder.
          </p>
        </div>
        <div className="probs">
          <div className="prob rv">
            <span className="pi">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="5" width="7" height="7" rx="1.5" />
                <rect x="6" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </span>
            <h3>Fragmented information</h3>
            <p>
              Sales in one tool, bank in another, receipts in a chat thread. No single version of
              the truth.
            </p>
            <q>“Which spreadsheet is the right one?”</q>
          </div>

          <div className="prob rv">
            <span className="pi">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            <h3>Manual processes</h3>
            <p>
              Copy-paste reconciliations, chasing approvals, rebuilding the same report every month.
            </p>
            <q>“Month-end takes us three weeks.”</q>
          </div>

          <div className="prob rv">
            <span className="pi">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                <path d="M4 20 20 4" />
              </svg>
            </span>
            <h3>Limited visibility</h3>
            <p>
              Profit by product, next month’s cash, the real cost of a channel. Too often it’s a
              guess.
            </p>
            <q>“Profitable on paper, short on cash.”</q>
          </div>
        </div>
      </div>
    </section>
  );
}
