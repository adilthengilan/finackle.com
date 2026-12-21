'use client';

import { useState } from 'react';
import { OWNER_QUESTIONS_DATA } from '@/lib/data/finackle-content';

export function OwnerQuestionsSection() {
  const [activeQuestion, setActiveQuestion] = useState(0);

  return (
    <section className="s" id="questions">
      <div className="wrap">
        <div className="sh">
          <div>
            <span className="lbl">The owner’s view</span>
            <h2>
              Questions your numbers should <span className="g">answer</span>.
            </h2>
          </div>
          <p>
            Your finance should be connected to the decisions you are making, not sitting in a
            folder. Pick a question.
          </p>
        </div>
        <div className="qgrid">
          <div className="qlist" role="tablist" aria-label="Owner questions">
            {OWNER_QUESTIONS_DATA.map((oq, idx) => (
              <button
                key={oq.num}
                type="button"
                role="tab"
                aria-selected={activeQuestion === idx}
                tabIndex={activeQuestion === idx ? 0 : -1}
                onClick={() => setActiveQuestion(idx)}
              >
                <span className="n">{oq.num}</span>
                <span>{oq.q}</span>
                <svg width="16" height="16" aria-hidden="true">
                  <use href="#arr" />
                </svg>
              </button>
            ))}
          </div>

          <div className="qans" role="tabpanel">
            <div className="tiny">How Finackle answers it</div>
            <h3>{OWNER_QUESTIONS_DATA[activeQuestion].title}</h3>
            <p>{OWNER_QUESTIONS_DATA[activeQuestion].desc}</p>
            <div className="rep">
              <span className="ri">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <path d="M14 3v6h6M8 13h8M8 17h5" />
                </svg>
              </span>
              <span className="rt">
                <b>{OWNER_QUESTIONS_DATA[activeQuestion].repTitle}</b>
                <small>{OWNER_QUESTIONS_DATA[activeQuestion].repSub}</small>
              </span>
            </div>
            <a className="btn btn-ink" href="#start" style={{ alignSelf: 'flex-start' }}>
              Get this for your business{' '}
              <svg width="16" height="16" aria-hidden="true">
                <use href="#arr" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
