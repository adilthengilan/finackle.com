import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { INSIGHTS_ARTICLES } from '@/lib/data/insights-articles';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { SubpageHero } from '@/components/ui/SubpageHero';
import { SITE_CONFIG } from '@/lib/config/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INSIGHTS_ARTICLES.map((art) => ({
    slug: art.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return { title: 'Guide Not Found | Finackle' };
  }
  return {
    title: `${article.title} | Finackle Finance Insights`,
    description: article.subtitle,
    openGraph: {
      title: article.title,
      description: article.subtitle,
      url: `${SITE_CONFIG.url}/insights/${article.slug}`,
      type: 'article',
    },
  };
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div id="finackle-app" className="finackle-wrapper">
      <Header />
      <main id="top" style={{ paddingBottom: '90px' }}>
        <SubpageHero
          backLink={{ href: '/insights', label: 'Back to Finance Insights' }}
          kicker={article.category}
          metaItems={[article.readTime, `Updated ${article.lastUpdated}`, 'Finackle Advisory Team']}
          title={article.title}
          description={article.subtitle}
          imageSrc={article.heroImage}
          imageAlt={article.heroImageAlt}
          imageCaption={`${article.category} Guide`}
          primaryCta={{ href: '/contact', label: 'Book Free Health Review' }}
        />

        {/* Article Body Content */}
        <section className="s" style={{ paddingTop: '56px' }}>
          <div className="wrap" style={{ maxWidth: '1040px' }}>
            <div className="card" style={{ padding: 'clamp(28px, 5vw, 56px)', backgroundColor: 'var(--paper)' }}>
              {/* Introduction paragraphs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', fontSize: '17px', lineHeight: '1.75', color: 'var(--fg)', marginBottom: '36px' }}>
                {article.introduction.map((intro, idx) => (
                  <p key={idx} style={{ fontWeight: idx === 0 ? 600 : 400, color: idx === 0 ? 'var(--ink)' : 'var(--fg)' }}>
                    {intro}
                  </p>
                ))}
              </div>

              {/* Sections */}
              {article.sections.map((sec, sIdx) => (
                <div key={sIdx} style={{ marginTop: '40px', paddingTop: '32px', borderTop: '1px solid var(--line)' }}>
                  <h2 style={{ fontSize: '24px', letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: '16px' }}>
                    {sec.heading}
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '16px', lineHeight: '1.7', color: 'var(--muted)' }}>
                    {sec.content.map((c, cIdx) => (
                      <p key={cIdx}>{c}</p>
                    ))}
                  </div>
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul style={{ margin: '18px 0 0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '15.5px', color: 'var(--fg)', fontWeight: 600 }}>
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                          <span style={{ color: 'var(--green)', fontWeight: 800 }}>•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* FAQs */}
              {article.faqs && article.faqs.length > 0 && (
                <div style={{ marginTop: '48px', paddingTop: '36px', borderTop: '2px solid var(--ink)' }}>
                  <h3 style={{ fontSize: '22px', marginBottom: '20px', color: 'var(--ink)' }}>
                    Frequently Asked Questions
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {article.faqs.map((faq, fIdx) => (
                      <div key={fIdx} style={{ backgroundColor: 'var(--soft)', borderRadius: '14px', padding: '20px' }}>
                        <h4 style={{ fontSize: '17px', color: 'var(--ink)', marginBottom: '8px' }}>
                          {faq.q}
                        </h4>
                        <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: '1.6' }}>
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom CTA Box */}
              <div style={{ marginTop: '48px', backgroundColor: 'var(--ink)', borderRadius: '20px', padding: '36px', color: 'var(--on-ink)', textAlign: 'center' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '10px', color: 'var(--on-ink)' }}>
                  Need expert support for your business?
                </h3>
                <p style={{ color: 'var(--on-ink-muted)', fontSize: '15.5px', maxWidth: '38em', margin: '0 auto 24px' }}>
                  Speak with Finackle to improve your accounting, cash flow forecasting, VAT readiness, and financial control.
                </p>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a className="btn btn-mint" href="/contact">
                    Book Free Health Review <svg width="18" height="18" aria-hidden="true"><use href="#arr"/></svg>
                  </a>
                  <a className="btn btn-line" href="/#quiz" style={{ borderColor: 'rgba(255,255,255,0.2)', color: '#FFFFFF', backgroundColor: 'transparent' }}>
                    Take Free Health Check
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
