'use client';

import { useEffect, useState } from 'react';

export function HeroMetricsCard() {
  const [cashVal, setCashVal] = useState(238);
  const [runwayVal, setRunwayVal] = useState('4.2');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let start: number | null = null;
    const duration = 1500;
    const targetCash = 238;
    const targetRunway = 4.2;

    const frame = (t: number) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCashVal(Math.round(targetCash * eased));
      setRunwayVal((targetRunway * eased).toFixed(1));
      if (p < 1) requestAnimationFrame(frame);
    };
    const req = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(req);
  }, []);

  return (
    <div style={{ position: 'relative' }}>
      <div className="card hero-card" data-nosnippet="" aria-label="Illustrative Finackle dashboard">
        <div className="ch">
          <div>
            <div className="tiny">A clearer view</div>
            <b>Your finance, in context.</b>
          </div>
          <span className="tagp">Demo view</span>
        </div>
        <div className="kp">
          <div>
            <div className="tiny">Cash position</div>
            <b>
              AED <span>{cashVal}K</span>
            </b>
            <small>Illustrative</small>
          </div>
          <div>
            <div className="tiny">Cash runway</div>
            <b>
              <span>{runwayVal}</span> months
            </b>
            <small>Illustrative</small>
          </div>
        </div>
        <svg
          className="chart"
          viewBox="0 0 400 140"
          role="img"
          aria-label="Illustrative monthly operating picture: actual line rising above plan"
        >
          <line className="gl" x1="0" y1="120" x2="400" y2="120" />
          <line className="gl" x1="0" y1="80" x2="400" y2="80" strokeDasharray="3 6" />
          <line className="gl" x1="0" y1="40" x2="400" y2="40" strokeDasharray="3 6" />
          <path className="b" d="M10 100 C80 96 140 90 200 84 S320 70 390 60" />
          <path
            className="a"
            d="M10 104 C50 98 70 88 100 92 S150 78 180 74 S230 84 260 66 S320 52 350 50 S380 36 390 32"
          />
          <circle cx="390" cy="32" r="5" fill="var(--green)" />
          <text x="6" y="136">Jun</text>
          <text x="82" y="136">Jul</text>
          <text x="160" y="136">Aug</text>
          <text x="238" y="136">Sep</text>
          <text x="316" y="136">Oct</text>
          <text x="372" y="136">Nov</text>
        </svg>
        <div className="cbar">
          <span>Profit, cash and next decisions, together.</span>
          <svg width="18" height="18" aria-hidden="true">
            <use href="#arr" />
          </svg>
        </div>
      </div>
    </div>
  );
}
