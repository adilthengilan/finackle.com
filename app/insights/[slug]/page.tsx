import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, X } from 'lucide-react';
import {
  INSIGHTS_ARTICLES,
  type InsightTable,
} from '@/lib/data/insights-articles';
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

  const canonicalUrl = `${SITE_CONFIG.url}/insights/${article.slug}`;
  const ogImageUrl = `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`;
  const title = article.seoTitle || `${article.title} | Finackle`;
  const description = article.seoDescription || article.subtitle;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: 'en_AE',
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [SITE_CONFIG.legalName],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: article.title,
        },
      ],
    },
  };
}

function ArticleTable({ table }: { table: InsightTable }) {
  return (
    <div
      className="mt-5 overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--bg)]"
      {...(table.illustrative ? { 'data-nosnippet': '' } : {})}
    >
      <table className="w-full border-collapse text-left text-[14.5px]">
        <thead>
          <tr className="border-b border-[var(--line)] bg-[var(--soft)]">
            {table.headers.map((header) => (
              <th
                key={header}
                className="px-4 py-3 font-bold text-[var(--ink)] whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className={rIdx < table.rows.length - 1 ? 'border-b border-[var(--line)]' : ''}
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-4 py-3 tabular-nums ${
                    cIdx === 0 ? 'font-semibold text-[var(--ink)]' : 'text-[var(--muted)]'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-col gap-2.5 pl-0 list-none">
      {items.map((item, idx) => (
        <li
          key={idx}
          className="flex items-start gap-2.5 text-[15.5px] leading-[1.6] text-[var(--fg)] font-medium"
        >
          <span
            className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--green)] shrink-0"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-col gap-2.5 pl-0 list-none">
      {items.map((item, idx) => (
        <li
          key={idx}
          className="flex items-start gap-2.5 text-[15.5px] leading-[1.6] text-[var(--fg)] font-semibold"
        >
          <span
            className="mt-0.5 w-5 h-5 rounded-full bg-[var(--mint)] text-[var(--mint-fg)] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Check size={13} strokeWidth={2.75} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CrossList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-col gap-2.5 pl-0 list-none">
      {items.map((item, idx) => (
        <li
          key={idx}
          className="flex items-start gap-2.5 text-[15.5px] leading-[1.6] text-[var(--muted)] font-medium"
        >
          <span
            className="mt-0.5 w-5 h-5 rounded-full bg-[var(--soft)] text-[var(--ink)] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <X size={13} strokeWidth={2.5} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const articleUrl = `${SITE_CONFIG.url}/insights/${article.slug}`;
  const articleImageUrl = `${SITE_CONFIG.url}${article.heroImage}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription || article.subtitle,
    image: articleImageUrl,
    inLanguage: 'en-AE',
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.url,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.url,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}${SITE_CONFIG.logoPath}`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    ...(article.officialSources && article.officialSources.length > 0
      ? { citation: article.officialSources.map((src) => src.url) }
      : {}),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_CONFIG.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Finance Insights',
        item: `${SITE_CONFIG.url}/insights`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: article.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <div id="finackle-app" className="finackle-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <Header />
      <main id="top" style={{ paddingBottom: '90px' }}>
        <SubpageHero
          backLink={{ href: '/insights', label: 'Back to Finance Insights' }}
          kicker={article.category}
          metaItems={[article.readTime, `Last updated: ${article.lastUpdated}`, SITE_CONFIG.legalName]}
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
              {/* Byline / Last updated */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  alignItems: 'center',
                  fontSize: '13.5px',
                  color: 'var(--muted)',
                  marginBottom: '24px',
                  paddingBottom: '18px',
                  borderBottom: '1px solid var(--line)',
                }}
              >
                <span>
                  Published by <strong style={{ color: 'var(--ink)' }}>{SITE_CONFIG.legalName}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Last updated:{' '}
                  <time dateTime={article.updatedAt} style={{ fontWeight: 700, color: 'var(--ink)' }}>
                    {article.lastUpdated}
                  </time>
                </span>
              </div>

              {/* Introduction */}
              <div className="flex flex-col gap-4 text-[17px] leading-[1.75] text-[var(--fg)] mb-8">
                {article.introduction.map((intro, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? 'font-semibold text-[var(--ink)]' : 'text-[var(--fg)]'}
                  >
                    {intro}
                  </p>
                ))}
                {article.introBullets && article.introBullets.length > 0 && (
                  <BulletList items={article.introBullets} />
                )}
                {article.introClosing && article.introClosing.length > 0 && (
                  <div className="flex flex-col gap-3.5 mt-2">
                    {article.introClosing.map((line, idx) => (
                      <p key={idx} className="text-[16.5px] leading-[1.72] text-[var(--fg)]">
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Sections */}
              {article.sections.map((sec, sIdx) => (
                <div
                  key={sIdx}
                  className="mt-10 pt-8 border-t border-[var(--line)]"
                >
                  <h2 className="text-[24px] lg:text-[26px] font-bold tracking-[-0.02em] text-[var(--ink)] mb-4">
                    {sec.heading}
                  </h2>

                  {sec.content && sec.content.length > 0 && (
                    <div className="flex flex-col gap-3.5 text-[16px] leading-[1.7] text-[var(--muted)]">
                      {sec.content.map((c, cIdx) => (
                        <p key={cIdx}>{c}</p>
                      ))}
                    </div>
                  )}

                  {sec.bullets && sec.bullets.length > 0 && <BulletList items={sec.bullets} />}
                  {sec.checklist && sec.checklist.length > 0 && <CheckList items={sec.checklist} />}
                  {sec.crosslist && sec.crosslist.length > 0 && <CrossList items={sec.crosslist} />}
                  {sec.table && <ArticleTable table={sec.table} />}

                  {sec.note && sec.note.length > 0 && (
                    <div className="flex flex-col gap-2.5 mt-4 text-[15.5px] leading-[1.68] text-[var(--fg)]">
                      {sec.note.map((n, nIdx) => (
                        <p key={nIdx}>{n}</p>
                      ))}
                    </div>
                  )}

                  {sec.subsections && sec.subsections.length > 0 && (
                    <div className="mt-6 flex flex-col gap-6">
                      {sec.subsections.map((sub, subIdx) => (
                        <div
                          key={subIdx}
                          className={
                            sub.subheading
                              ? 'rounded-2xl border border-[var(--line)] bg-[var(--bg)]/60 p-5 lg:p-6'
                              : ''
                          }
                        >
                          {sub.subheading && (
                            <h3 className="text-[18.5px] font-bold text-[var(--ink)] mb-2.5">
                              {sub.subheading}
                            </h3>
                          )}
                          {sub.content && sub.content.length > 0 && (
                            <div className="flex flex-col gap-2.5 text-[15.5px] leading-[1.68] text-[var(--muted)]">
                              {sub.content.map((line, lIdx) => (
                                <p key={lIdx}>{line}</p>
                              ))}
                            </div>
                          )}
                          {sub.bullets && sub.bullets.length > 0 && <BulletList items={sub.bullets} />}
                          {sub.checklist && sub.checklist.length > 0 && <CheckList items={sub.checklist} />}
                          {sub.crosslist && sub.crosslist.length > 0 && <CrossList items={sub.crosslist} />}
                          {sub.table && <ArticleTable table={sub.table} />}
                          {sub.note && sub.note.length > 0 && (
                            <div className="flex flex-col gap-2 mt-3.5 text-[15px] leading-[1.65] text-[var(--fg)]">
                              {sub.note.map((n, nIdx) => (
                                <p key={nIdx}>{n}</p>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Official Sources */}
              {article.officialSources && article.officialSources.length > 0 && (
                <div className="mt-10 p-6 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                  <h3 className="text-[17px] font-bold text-[var(--ink)] mb-2.5">
                    Official Sources
                  </h3>
                  <ul className="m-0 pl-5 flex flex-col gap-2">
                    {article.officialSources.map((source) => (
                      <li key={source.url} className="text-[14.5px] text-[var(--muted)]">
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--green)] font-bold underline"
                        >
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* FAQs */}
              {article.faqs && article.faqs.length > 0 && (
                <div className="mt-12 pt-9 border-t-2 border-[var(--ink)]">
                  <h2 className="text-[22px] font-bold text-[var(--ink)] mb-5">
                    Frequently Asked Questions
                  </h2>
                  <div className="flex flex-col gap-4">
                    {article.faqs.map((faq, fIdx) => (
                      <div key={fIdx} className="bg-[var(--soft)] rounded-2xl p-5">
                        <h3 className="text-[17px] font-bold text-[var(--ink)] mb-2">
                          {faq.q}
                        </h3>
                        <p className="text-[15px] text-[var(--muted)] leading-[1.6]">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Final Thoughts */}
              {article.finalThoughts && article.finalThoughts.length > 0 && (
                <div className="mt-10 pt-8 border-t border-[var(--line)]">
                  <h2 className="text-[22px] font-bold text-[var(--ink)] mb-3.5">
                    Final Thoughts
                  </h2>
                  <div className="flex flex-col gap-3 text-[16px] leading-[1.72] text-[var(--muted)]">
                    {article.finalThoughts.map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom CTA Box */}
              <div className="mt-12 bg-[var(--ink)] rounded-[20px] p-9 text-[var(--on-ink)] text-center">
                <h3 className="text-[24px] font-bold mb-2.5 text-[var(--on-ink)]">
                  {article.ctaBox?.heading || 'Need expert support for your business?'}
                </h3>
                <p className="text-[var(--on-ink-muted)] text-[15.5px] max-w-[38em] mx-auto mb-6 leading-[1.65]">
                  {article.ctaBox?.body ||
                    `Speak with ${SITE_CONFIG.legalName} to improve your accounting, cash flow forecasting, VAT readiness, and financial control.`}
                </p>
                <div className="flex gap-3 justify-center flex-wrap">
                  <Link className="btn btn-mint" href="/contact">
                    Book Free Health Review <svg width="18" height="18" aria-hidden="true"><use href="#arr"/></svg>
                  </Link>
                  <Link className="btn btn-line" href="/#quiz" style={{ borderColor: 'rgba(255,255,255,0.2)', color: '#FFFFFF', backgroundColor: 'transparent' }}>
                    Take Free Health Check
                  </Link>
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
