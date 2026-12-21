export function ScorePromoSection() {
  return (
    <section className="score-promo" aria-label="Free Finance Health Score">
      <div className="wrap">
        <div className="sp-card rv">
          <div className="sp-l">
            <span className="sp-ic">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12h4l3 8 4-16 3 8h4" />
              </svg>
            </span>
            <div>
              <b>Free Finance Health Check</b>
              <p>
                Answer 10 quick questions and receive a personalised Finance Health Report with your
                score, key risks, and practical recommendations to strengthen reporting, cash flow,
                and financial controls.
              </p>
            </div>
          </div>
          <a className="btn btn-ink" href="#quiz">
            Start my free check{' '}
            <svg width="18" height="18" aria-hidden="true">
              <use href="#arr" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
