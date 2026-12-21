'use client';

import Link from 'next/link';
import { ArrowRight, BookMarked, FileText } from 'lucide-react';
import { getGroupedInsights, INSIGHTS_RESOURCES } from '@/lib/config/navigation';

interface FinanceInsightsMegaMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function FinanceInsightsMegaMenu({
  isOpen,
  pathname,
  onClose,
}: FinanceInsightsMegaMenuProps) {
  const groupedInsights = getGroupedInsights();

  return (
    <div
      id="insights-mega-menu"
      role="region"
      aria-label="Finance Insights Menu"
      aria-hidden={!isOpen}
      inert={isOpen ? undefined : true}
      className={`absolute inset-x-0 top-full z-[150] pointer-events-none transition-all duration-200 ease-out ${
        isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-1.5 invisible'
      }`}
    >
      {/* Centered hover bridge keeps cursor connected when moving from trigger to dropdown */}
      <div
        className={`mx-auto w-[min(1080px,calc(100vw-32px))] pt-2 ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="max-h-[calc(100dvh-96px)] overflow-y-auto overscroll-contain bg-[var(--paper)] border border-[var(--line)] rounded-3xl shadow-[0_30px_70px_-20px_rgba(12,30,60,0.24)] p-5 xl:p-6">
          <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[var(--line)]">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--green)]">
                Finance Insights &amp; UAE Guides
              </div>
              <div className="text-[14px] text-[var(--muted)] mt-0.5">
                Practical frameworks for UAE VAT, Corporate Tax, E-Invoicing, cash forecasting, and CFO strategy.
              </div>
            </div>
            <Link
              href="/insights"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--ink)] hover:text-[var(--green)] no-underline whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View All Guides</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-12 gap-5 xl:gap-6 items-start">
            {/* 3 Insight Category Columns */}
            <div className="col-span-9 grid grid-cols-3 gap-4 xl:gap-5">
              {groupedInsights.map((group) => (
                <div key={group.title} className="flex flex-col gap-2">
                  <div className="px-2 pb-1.5 border-b border-[var(--line)]">
                    <span className="text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-[var(--ink)]">
                      {group.title}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {group.items.map((art) => {
                      const isActive = pathname === `/insights/${art.slug}`;
                      return (
                        <Link
                          key={art.slug}
                          href={`/insights/${art.slug}`}
                          onClick={onClose}
                          className={`group flex items-start gap-2.5 p-2.5 rounded-2xl no-underline transition-colors duration-150 ${
                            isActive ? 'bg-[var(--mint)]/70' : 'hover:bg-[var(--soft)]'
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                              isActive
                                ? 'bg-[var(--ink)] text-[var(--green-hi)]'
                                : 'bg-[var(--soft)] text-[var(--green)] group-hover:bg-[var(--ink)] group-hover:text-[var(--green-hi)]'
                            }`}
                          >
                            <FileText size={15} aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-bold text-[var(--ink)] group-hover:text-[var(--green)] leading-snug transition-colors">
                              {art.title}
                            </div>
                            <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--faint)] mt-1">
                              <span>{art.category}</span>
                              <span aria-hidden="true">·</span>
                              <span>{art.readTime}</span>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Guides & Resources Sidebar */}
            <div className="col-span-3 rounded-2xl bg-[var(--soft)] border border-[var(--line)] p-4 flex flex-col justify-between self-stretch">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[var(--green)] mb-3">
                  <BookMarked size={14} aria-hidden="true" />
                  <span>Guides &amp; Resources</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {INSIGHTS_RESOURCES.map((res) => (
                    <Link
                      key={res.href}
                      href={res.href}
                      onClick={onClose}
                      className="group block p-2.5 rounded-xl bg-[var(--paper)] border border-[var(--line)] hover:border-[var(--green)] no-underline transition-colors"
                    >
                      <div className="flex items-center justify-between text-[13px] font-bold text-[var(--ink)] group-hover:text-[var(--green)]">
                        <span>{res.label}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </div>
                      <div className="text-[11.5px] text-[var(--muted)] mt-0.5 leading-snug">{res.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
