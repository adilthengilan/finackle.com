'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react';

interface SubpageHeroProps {
  kicker?: string;
  backLink?: {
    href: string;
    label: string;
  };
  metaItems?: string[];
  title: string;
  highlightedWord?: string;
  description: string;
  secondaryDescription?: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption?: string;
  primaryCta?: {
    href: string;
    label: string;
  };
  secondaryCta?: {
    href: string;
    label: string;
  };
}

export function SubpageHero({
  kicker,
  backLink,
  metaItems = [],
  title,
  highlightedWord,
  description,
  secondaryDescription,
  imageSrc,
  imageAlt,
  imageCaption,
  primaryCta,
  secondaryCta,
}: SubpageHeroProps) {
  const [imgError, setImgError] = useState(false);

  const renderTitle = () => {
    if (!highlightedWord || !title.includes(highlightedWord)) {
      return title;
    }
    const parts = title.split(highlightedWord);
    return (
      <>
        {parts[0]}
        <span className="text-[var(--green)]">{highlightedWord}</span>
        {parts.slice(1).join(highlightedWord)}
      </>
    );
  };

  return (
    <section className="subpage-hero border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="wrap py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {backLink && (
              <div className="mb-4">
                <Link
                  href={backLink.href}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--green)] hover:text-[var(--ink)] no-underline transition-colors"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>{backLink.label}</span>
                </Link>
              </div>
            )}

            {(kicker || metaItems.length > 0) && (
              <div className="flex flex-wrap items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--green)] mb-3">
                {kicker && <span>{kicker}</span>}
                {kicker && metaItems.length > 0 && (
                  <span className="text-[var(--line)]" aria-hidden="true">
                    ·
                  </span>
                )}
                {metaItems.map((meta, idx) => (
                  <span key={idx} className="inline-flex items-center gap-2.5 text-[var(--faint)] normal-case tracking-normal font-semibold">
                    {idx > 0 && (
                      <span className="text-[var(--line)]" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span>{meta}</span>
                  </span>
                ))}
              </div>
            )}

            <h1
              className="font-bold tracking-[-0.035em] text-[var(--ink)] leading-[1.08]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
            >
              {renderTitle()}
            </h1>

            <p className="text-[17px] lg:text-[18px] text-[var(--muted)] leading-[1.65] mt-5 max-w-[38em]">
              {description}
            </p>
            {secondaryDescription && (
              <p className="text-[16px] lg:text-[17px] text-[var(--muted)] leading-[1.65] mt-3.5 max-w-[38em]">
                {secondaryDescription}
              </p>
            )}

            {(primaryCta || secondaryCta) && (
              <div className="flex flex-wrap items-center gap-3 mt-7">
                {primaryCta && (
                  <Link href={primaryCta.href} className="btn btn-ink whitespace-nowrap">
                    <span>{primaryCta.label}</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                )}
                {secondaryCta && (
                  <Link href={secondaryCta.href} className="btn btn-line whitespace-nowrap">
                    <span>{secondaryCta.label}</span>
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Right Connecting Visual Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[260px] lg:min-h-[340px] rounded-[24px] overflow-hidden border border-[var(--line)] bg-[var(--paper)] shadow-[0_24px_50px_-24px_rgba(12,30,60,0.28)]">
              {!imgError ? (
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover block"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[var(--soft)] to-[var(--mint)]">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--ink)] text-[var(--green-hi)] flex items-center justify-center mb-3">
                    <FileText size={26} aria-hidden="true" />
                  </div>
                  <div className="text-[16px] font-bold text-[var(--ink)] max-w-[22ch]">{title}</div>
                </div>
              )}

              {imageCaption && !imgError && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C1E3C]/85 via-[#0C1E3C]/45 to-transparent px-5 py-4 pt-10">
                  <p className="text-[13px] font-semibold text-white/95 leading-snug">
                    {imageCaption}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
