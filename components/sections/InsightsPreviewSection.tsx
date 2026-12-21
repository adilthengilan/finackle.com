import Link from 'next/link';
import { INSIGHTS_ARTICLES } from '@/lib/data/insights-articles';

export function InsightsPreviewSection() {
  return (
    <section className="s" id="insights" style={{ paddingTop: '10px' }}>
      <div className="wrap">
        <div className="sh">
          <div>
            <span className="lbl">Finance Insights</span>
            <h2>Practical guides for UAE business owners.</h2>
          </div>
          <p>
            Plain-English guides on CFO advisory, VAT compliance, Corporate Tax, e-invoicing,
            reporting, and cash flow management.{' '}
            <Link
              href="/insights"
              style={{ color: 'var(--green)', fontWeight: 700, textDecoration: 'underline' }}
            >
              View all guides
            </Link>
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {INSIGHTS_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="svc rv"
              style={{ textDecoration: 'none', padding: '26px' }}
            >
              <div className="flex items-center gap-2 text-[12px] font-bold">
                <span className="uppercase tracking-[0.08em] text-[var(--green)]">
                  {article.category}
                </span>
                <span className="text-[var(--line)]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[var(--faint)]">{article.readTime}</span>
              </div>
              <h3 style={{ fontSize: '19px', lineHeight: 1.28, marginTop: '10px' }}>
                {article.title}
              </h3>
              <p style={{ fontSize: '14.5px', lineHeight: 1.55 }}>{article.subtitle}</p>
              <span className="go" style={{ marginTop: 'auto', paddingTop: '10px' }}>
                Read guide{' '}
                <svg width="16" height="16" aria-hidden="true">
                  <use href="#arr" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
