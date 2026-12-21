'use client';

import Image from 'next/image';
import { useState } from 'react';
import type React from 'react';
import { submitHealthCheckReport } from '@/lib/api/enquiry';
import { SITE_CONFIG } from '@/lib/config/site';
import quizConfigJson from '@/lib/data/quiz-config.json';
import type { QuizConfig } from '@/types/quiz';

const config: QuizConfig = quizConfigJson as QuizConfig;

export function FinanceHealthQuiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [gateEmail, setGateEmail] = useState('');
  const [gateFirstName, setGateFirstName] = useState('');
  const [gateCompany, setGateCompany] = useState('');
  const [gateMsg, setGateMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [gateSubmitting, setGateSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [waPhone, setWaPhone] = useState('');
  const [waMsg, setWaMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const computeReport = () => {
    let qIdx = 0;
    let sum = 0;
    let max = 0;
    let answeredCount = 0;
    const areasComputed: Array<{
      key: string;
      name: string;
      report_name: string;
      pct: number;
      level: string;
      lines: Array<{ q: string; a: string; score: number }>;
      win: string;
      plan: string[];
      order: number;
    }> = [];
    const findings: Array<{ text: string; area: string; score: number; order: number }> = [];

    config.areas.forEach((area, ai) => {
      let aSum = 0;
      let aMax = 0;
      const lines: Array<{ q: string; a: string; score: number }> = [];

      area.questions.forEach((question) => {
        const oi = answers[qIdx];
        const opt = oi !== undefined && question.options[oi] ? question.options[oi] : null;
        if (opt) answeredCount++;
        const s = opt ? opt.score : 0;
        aSum += s;
        aMax += 3;
        lines.push({ q: question.q, a: opt ? opt.label : 'Not answered', score: s });
        if (opt && opt.finding) {
          findings.push({ text: opt.finding, area: area.report_name, score: s, order: qIdx });
        }
        qIdx++;
      });

      const pct = Math.round((aSum / Math.max(1, aMax)) * 100);
      let level = config.levels[config.levels.length - 1].label;
      for (let i = 0; i < config.levels.length; i++) {
        if (pct >= config.levels[i].min) {
          level = config.levels[i].label;
          break;
        }
      }
      areasComputed.push({
        key: area.key,
        name: area.name,
        report_name: area.report_name,
        pct,
        level,
        lines,
        win: area.win,
        plan: area.plan,
        order: ai,
      });
      sum += aSum;
      max += aMax;
    });

    const score = Math.round((sum / Math.max(1, max)) * 100);
    let band = config.bands[config.bands.length - 1];
    for (let b = 0; b < config.bands.length; b++) {
      if (score <= config.bands[b].max) {
        band = config.bands[b];
        break;
      }
    }

    let strongest = areasComputed[0];
    areasComputed.forEach((a) => {
      if (a.pct > strongest.pct) strongest = a;
    });

    const weak = areasComputed
      .filter((a) => a.pct < config.attention_below)
      .sort((x, y) => x.pct - y.pct || x.order - y.order);

    findings.sort((a, b) => a.score - b.score || a.order - b.order);
    let risks = findings.filter((f) => f.score <= 1).slice(0, 3);
    if (risks.length < 3) {
      risks = risks.concat(findings.filter((f) => f.score === 2)).slice(0, 3);
    }

    const wins = weak.slice(0, 3).map((w) => ({ area: w.report_name, text: w.win }));
    for (let n = 0; wins.length < 3 && n < config.next_wins.length; n++) {
      wins.push({ area: 'Next stage', text: config.next_wins[n] });
    }

    const planAreas = weak.slice(0, 3);
    const plan: string[][] = [[], [], []];
    for (let p = 0; p < 3; p++) {
      if (planAreas.length) {
        planAreas.forEach((pa) => {
          plan[p].push(pa.plan[p]);
        });
      } else {
        plan[p].push(config.next_plan[p]);
      }
    }

    let timeline = config.timelines[config.timelines.length - 1].text;
    for (let t = 0; t < config.timelines.length; t++) {
      if (weak.length <= config.timelines[t].max_areas) {
        timeline = config.timelines[t].text;
        break;
      }
    }

    const whoText = gateCompany.trim() || gateFirstName.trim() || 'Your business';
    let summary = `${whoText} scores ${score}/100, which puts it in the “${band.title}” range. `;
    if (!weak.length) {
      summary += `All five areas are well controlled, and ${strongest.report_name} is the strongest. The next gains are in planning, forecasting and insight.`;
    } else {
      const weakNames = weak.slice(0, 3).map((w) => w.report_name);
      const joinedNames =
        weakNames.length <= 1
          ? weakNames.join('')
          : weakNames.slice(0, -1).join(', ') + ' and ' + weakNames[weakNames.length - 1];
      summary += `${strongest.report_name} is the strongest area, while ${joinedNames} ${
        weakNames.length === 1 ? 'needs' : 'need'
      } the most attention. `;
      if (risks.length) {
        summary += `The most important risk we found is: ${risks[0].text}. `;
      }
      summary += `Closing these gaps would take an estimated ${timeline}.`;
    }

    const recTitle = 'Based on your answers, we’d recommend a 30-minute Finance Health Review.';
    const countWords = ['no', 'one', 'two', 'three', 'four', 'five'];
    const recText = weak.length
      ? `We identified ${countWords[weak.length]} area${
          weak.length === 1 ? '' : 's'
        } where you could improve visibility and cash control. In the review we’ll go through this report with you and agree where to start.`
      : 'Your finance function is in good shape. In the review we’ll look at the next stage: budgeting, forecasting and decision support.';

    return {
      score,
      band,
      answeredCount,
      areas: areasComputed,
      risks,
      wins,
      plan,
      timeline,
      summary,
      recTitle,
      recText,
    };
  };

  const reportData = computeReport();
  const allAnswered = reportData.answeredCount === config.total;

  const handleSelectOption = (qIndex: number, optIndex: number) => {
    setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
  };

  const handleUnlockGate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gateEmail.trim() || !gateEmail.includes('@') || !gateEmail.includes('.')) {
      setGateMsg({
        type: 'err',
        text: 'Please enter a valid work email so we can send your report.',
      });
      return;
    }

    setGateSubmitting(true);
    setGateMsg(null);

    const clientName = gateFirstName.trim() || gateCompany.trim() || 'Finance Leader';
    const riskTexts = reportData.risks.map((r) => r.text);
    const planItems = reportData.plan.flat().filter(Boolean);

    const result = await submitHealthCheckReport({
      name: clientName,
      email: gateEmail.trim(),
      company: gateCompany.trim(),
      service: 'Finance Health Check Report',
      lead_type: 'health_checked_client',
      score: reportData.score,
      band_title: reportData.band.title,
      band_text: reportData.band.text,
      risks: riskTexts,
      priorities: planItems,
      timeline: reportData.timeline,
      message: `Health Checked Client submission. Score: ${reportData.score}/100 (${reportData.band.title}). Key risks: ${riskTexts.join('; ') || 'None identified'}.`,
    });

    setGateMsg({
      type: result.success ? 'ok' : 'err',
      text: result.message,
    });
    setUnlocked(true);
    setGateSubmitting(false);

    setTimeout(() => {
      document.getElementById('hsReport')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  };

  const handleWaFollowup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waPhone.trim()) {
      setWaMsg({ type: 'err', text: 'Please enter a phone or WhatsApp number.' });
      return;
    }
    const text = `Hello Finackle, I completed the Finance Health Check (Score: ${reportData.score}/100 - ${reportData.band.title}). Phone: ${waPhone.trim()}. Please send me WhatsApp follow-up support.`;
    const waUrl = `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
    setWaMsg({ type: 'ok', text: 'Opening WhatsApp to send your request.' });
  };

  return (
    <section className="s" id="quiz" style={{ paddingTop: '0' }}>
      <div className="wrap">
        <div className="quiz" id="hs">
          {/* Left Column: Live Score & Unlock Gate */}
          <div className="qz-left">
            <span className="lbl">Free Finance Health Check</span>
            <h2>How healthy are your finances?</h2>
            <p>
              Answer 10 quick questions and receive a personalised Finance Health Report with your
              score, key risks, and practical recommendations to strengthen reporting, cash flow,
              and financial controls.
            </p>

            <div className="score" aria-live="polite">
              <div className="big">
                <span>{reportData.score}</span>
                <small> / 100</small>
              </div>
              <div className="meter">
                <i
                  style={{
                    width: `${reportData.score}%`,
                    backgroundColor:
                      reportData.band.colour === 'amber' ? 'var(--amber)' : 'var(--green-hi)',
                  }}
                />
              </div>
              <h4>{reportData.answeredCount === 0 ? 'Start answering' : reportData.band.title}</h4>
              <p>
                {reportData.answeredCount === 0
                  ? 'It takes about two minutes. Pick the answer closest to how things work today.'
                  : reportData.answeredCount < config.total
                  ? `${config.total - reportData.answeredCount} more to see your result.`
                  : reportData.band.text}
              </p>
              <div className="hs-progress">
                {reportData.answeredCount} of {config.total} answered
              </div>
            </div>

            {allAnswered && !unlocked && (
              <form className="hs-gate" onSubmit={handleUnlockGate} noValidate>
                <h4>Your Finance Health Report is ready</h4>
                <p>
                  We found {reportData.risks.length || 'no major'}{' '}
                  {reportData.risks.length === 1 ? 'risk' : 'risks'} and three priorities for you.
                  Enter your work email to see your full report, including a 90-day improvement
                  plan.
                </p>
                {gateMsg && (
                  <div className={`form-msg ${gateMsg.type}`} role="status">
                    {gateMsg.text}
                  </div>
                )}
                <label className="fl" htmlFor="hsEmail">
                  Work email
                  <input
                    id="hsEmail"
                    name="email"
                    type="email"
                    value={gateEmail}
                    onChange={(e) => setGateEmail(e.target.value)}
                    required
                    maxLength={160}
                    placeholder="you@company.com"
                  />
                </label>
                <div className="two">
                  <label className="fl" htmlFor="hsFirst">
                    First name <span className="opt">(optional)</span>
                    <input
                      id="hsFirst"
                      name="first_name"
                      type="text"
                      value={gateFirstName}
                      onChange={(e) => setGateFirstName(e.target.value)}
                      maxLength={60}
                    />
                  </label>
                  <label className="fl" htmlFor="hsCompany">
                    Company <span className="opt">(optional)</span>
                    <input
                      id="hsCompany"
                      name="company"
                      type="text"
                      value={gateCompany}
                      onChange={(e) => setGateCompany(e.target.value)}
                      maxLength={120}
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  className="btn btn-mint"
                  id="hsSubmit"
                  disabled={gateSubmitting}
                >
                  {gateSubmitting ? 'Sending report...' : 'Show my free report'}{' '}
                  <svg width="18" height="18" aria-hidden="true">
                    <use href="#arr" />
                  </svg>
                </button>
                <p className="fine">We’ll also email you a copy. No spam, unsubscribe any time.</p>
              </form>
            )}
          </div>

          {/* Right Column: 10 Questions across 5 Groups */}
          <div className="qs" id="hsQuestions">
            {(() => {
              let globalQIndex = 0;
              return config.areas.map((area) => (
                <div className="qa-group" key={area.key}>
                  <div className="qa-h">{area.name}</div>
                  {area.questions.map((q) => {
                    const currentQIndex = globalQIndex++;
                    const isDone = answers[currentQIndex] !== undefined;
                    return (
                      <div
                        className={`hq ${isDone ? 'done' : ''}`}
                        role="radiogroup"
                        key={q.q}
                        aria-labelledby={`hql${currentQIndex}`}
                      >
                        <p id={`hql${currentQIndex}`}>
                          <span className="hq-n">
                            {currentQIndex < 9 ? `0${currentQIndex + 1}` : currentQIndex + 1}
                          </span>
                          {q.q}
                        </p>
                        <div className="hq-opts">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = answers[currentQIndex] === optIdx;
                            return (
                              <label
                                key={opt.label}
                                className={`hq-opt ${isSelected ? 'on' : ''}`}
                                onClick={() => handleSelectOption(currentQIndex, optIdx)}
                              >
                                <input
                                  type="radio"
                                  name={`hq${currentQIndex}`}
                                  value={optIdx}
                                  checked={isSelected}
                                  onChange={() => handleSelectOption(currentQIndex, optIdx)}
                                />
                                <span>{opt.label}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ));
            })()}
          </div>
        </div>

        {/* Generated Confidential Finance Health Report */}
        {unlocked && (
          <article className="hr" id="hsReport" tabIndex={-1}>
            <header className="hr-top">
              <span className="hr-brand">
                <span className="logo-tile">
                  <Image src={SITE_CONFIG.logoPath} alt="" width={21} height={30} />
                </span>
                {SITE_CONFIG.name}
              </span>
              <span className="hr-conf">Finance Health Report · Confidential</span>
            </header>

            <div className="hr-title">
              <div>
                <h3>Finance Health Report</h3>
                <p>
                  Prepared for <b>{gateCompany.trim() || gateFirstName.trim() || 'your business'}</b>{' '}
                  ·{' '}
                  {new Date().toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div
                className="hr-ring"
                id="rpRing"
                style={
                  {
                    '--p': reportData.score,
                    '--c':
                      reportData.band.colour === 'amber' ? 'var(--amber)' : 'var(--green)',
                  } as React.CSSProperties
                }
              >
                <b>{reportData.score}</b>
                <small>/ 100</small>
              </div>
            </div>

            <section className="hr-sec">
              <h4>
                <span>01</span>Executive summary
              </h4>
              <p className="hr-lead">{reportData.summary}</p>
            </section>

            <section className="hr-sec">
              <h4>
                <span>02</span>Finance Health Score
              </h4>
              <div className="hr-scoregrid">
                <div>
                  <span
                    className={`hr-band ${reportData.band.colour === 'amber' ? 'amber' : ''}`}
                  >
                    {reportData.band.title}
                  </span>
                  <p className="hr-muted">{reportData.band.text}</p>
                  <div className="hr-scale" aria-hidden="true">
                    <span style={{ flex: 40 }}>
                      <i>At risk</i>
                      <em>0–39</em>
                    </span>
                    <span style={{ flex: 25 }}>
                      <i>Developing</i>
                      <em>40–64</em>
                    </span>
                    <span style={{ flex: 20 }}>
                      <i>Well managed</i>
                      <em>65–84</em>
                    </span>
                    <span style={{ flex: 16 }}>
                      <i>Strong financial control</i>
                      <em>85–100</em>
                    </span>
                    <b
                      className="hr-you"
                      style={{ left: `${Math.min(98, Math.max(2, reportData.score))}%` }}
                    >
                      You · {reportData.score}
                    </b>
                  </div>
                </div>
                <table className="hr-bench">
                  <tbody>
                    <tr>
                      <td>Your score</td>
                      <td>
                        <b>{reportData.score}</b>/100
                      </td>
                    </tr>
                    <tr>
                      <td>Businesses with strong financial control</td>
                      <td>
                        <b>85+</b>/100
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="hr-sec">
              <h4>
                <span>03</span>Maturity by area
              </h4>
              <div className="hr-areas">
                {reportData.areas.map((ar) => (
                  <div
                    className={`hr-area ${ar.pct < config.attention_below ? 'weak' : ''}`}
                    key={ar.key}
                  >
                    <div className="hr-area-h">
                      <b>{ar.report_name}</b>
                      <span className="hr-lvl">{ar.level}</span>
                    </div>
                    <span className="hr-bar">
                      <i style={{ width: `${ar.pct}%` }} />
                    </span>
                    <div className="hr-area-f">
                      <span className="hr-pct">{ar.pct}%</span>
                    </div>
                    <ul className="hr-ans">
                      {ar.lines.map((ln) => (
                        <li key={ln.q}>{ln.a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <div className="hr-two">
              <section className="hr-sec">
                <h4>
                  <span>04</span>Biggest risks
                </h4>
                <ul className="hr-risks">
                  {reportData.risks.length === 0 ? (
                    <li className="none">
                      No major risks found. Every answer shows a well-run process.
                    </li>
                  ) : (
                    reportData.risks.map((rk) => (
                      <li key={rk.text}>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                          <path d="M12 9v4M12 17h.01" />
                        </svg>
                        <div>
                          <b>{rk.text}</b>
                          <small>{rk.area}</small>
                        </div>
                      </li>
                    ))
                  )}
                </ul>
              </section>

              <section className="hr-sec">
                <h4>
                  <span>05</span>Top 3 priorities
                </h4>
                <ol className="hr-wins">
                  {reportData.wins.map((wn) => (
                    <li key={wn.text}>
                      <div>
                        {wn.text}
                        <small>{wn.area}</small>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            <section className="hr-sec">
              <h4>
                <span>06</span>Suggested 90-day improvement plan
              </h4>
              <div className="hr-plan">
                <div>
                  <span className="tiny">Days 1–30</span>
                  <ul>
                    {reportData.plan[0].map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="tiny">Days 31–60</span>
                  <ul>
                    {reportData.plan[1].map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="tiny">Days 61–90</span>
                  <ul>
                    {reportData.plan[2].map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="hr-time">
                Estimated implementation: <b>{reportData.timeline}</b>
              </p>
            </section>

            <section className="hr-rec">
              <div>
                <b>{reportData.recTitle}</b>
                <p>{reportData.recText}</p>
              </div>
              <div className="hr-btns no-print">
                <a className="btn btn-ink" href="#start">
                  Book my Finance Health Review{' '}
                  <svg width="18" height="18" aria-hidden="true">
                    <use href="#arr" />
                  </svg>
                </a>
                <button
                  type="button"
                  className="btn btn-line"
                  onClick={() => window.print()}
                >
                  Print report
                </button>
              </div>
              <form className="hr-wa no-print" onSubmit={handleWaFollowup} noValidate>
                <label className="fl" htmlFor="rpPhone">
                  Want follow-up support on WhatsApp? Add your number.
                  <span className="hr-wa-row">
                    <input
                      id="rpPhone"
                      name="phone"
                      type="tel"
                      value={waPhone}
                      onChange={(e) => setWaPhone(e.target.value)}
                      maxLength={40}
                      placeholder="+971 5x xxx xxxx"
                    />
                    <button type="submit" className="btn btn-ink">
                      Send
                    </button>
                  </span>
                </label>
                {waMsg && (
                  <div className={`form-msg ${waMsg.type}`} role="status">
                    {waMsg.text}
                  </div>
                )}
              </form>
            </section>

            <p className="hr-foot">
              This report is a quick self-assessment based on your answers, not an audit.{' '}
              {SITE_CONFIG.legalName} · {SITE_CONFIG.email} · {SITE_CONFIG.whatsappDisplay}
            </p>
          </article>
        )}
      </div>
    </section>
  );
}
