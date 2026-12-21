'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getGroupedServices } from '@/lib/config/navigation';
import { ServiceIcon } from './ServiceIcon';

interface ServicesMegaMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function ServicesMegaMenu({ isOpen, pathname, onClose }: ServicesMegaMenuProps) {
  const grouped = getGroupedServices();

  return (
    <div
      id="services-mega-menu"
      role="region"
      aria-label="Services Menu"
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
                Finackle Services
              </div>
              <div className="text-[14px] text-[var(--muted)] mt-0.5">
                Complete finance operations, reporting, tax compliance, and CFO advisory for UAE businesses.
              </div>
            </div>
            <Link
              href="/services"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--ink)] hover:text-[var(--green)] no-underline whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Explore All Services</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-12 gap-5 xl:gap-6 items-start">
            {/* 3 Service Category Columns */}
            <div className="col-span-9 grid grid-cols-3 gap-4 xl:gap-5">
              {grouped.map((group) => (
                <div key={group.category} className="flex flex-col gap-2">
                  <div className="px-2 pb-1.5 border-b border-[var(--line)]">
                    <div className="text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-[var(--ink)]">
                      {group.category}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    {group.items.map((svc) => {
                      const isActive = pathname === `/services/${svc.slug}`;
                      return (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          onClick={onClose}
                          className={`group flex items-start gap-3 p-2.5 rounded-2xl no-underline transition-colors duration-150 ${
                            isActive ? 'bg-[var(--mint)]/70' : 'hover:bg-[var(--soft)]'
                          }`}
                        >
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              isActive
                                ? 'bg-[var(--ink)] text-[var(--green-hi)]'
                                : 'bg-[var(--mint)] text-[var(--mint-fg)] group-hover:bg-[var(--ink)] group-hover:text-[var(--green-hi)]'
                            }`}
                          >
                            <ServiceIcon name={svc.iconName} size={17} />
                          </span>
                          <div className="min-w-0">
                            <div className="text-[14px] font-bold text-[var(--ink)] group-hover:text-[var(--green)] leading-snug transition-colors">
                              {svc.title}
                            </div>
                            <p className="text-[12px] text-[var(--muted)] leading-snug mt-0.5 line-clamp-2">
                              {svc.shortDesc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Featured Diagnostic Panel */}
            <div className="col-span-3 rounded-2xl bg-[var(--ink)] text-[var(--on-ink)] p-5 flex flex-col justify-between self-stretch">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[var(--green-hi)]">
                  Free Diagnostic
                </div>
                <h3 className="text-[17px] font-bold text-white leading-snug mt-2">
                  Free Finance Health Check
                </h3>
                <p className="text-[13px] text-[var(--on-ink-muted)] leading-relaxed mt-2">
                  Answer 10 quick questions to identify key financial risks, gaps, and a tailored 90-day priority plan.
                </p>
                <ul className="list-none p-0 mt-4 flex flex-col gap-2 text-[12.5px] text-[var(--on-ink-muted)]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[var(--green-hi)] shrink-0" aria-hidden="true" />
                    <span>Instant personalised score</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[var(--green-hi)] shrink-0" aria-hidden="true" />
                    <span>30-min advisor review option</span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--ink-line)] flex flex-col gap-2">
                <Link
                  href="/#quiz"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-full bg-[var(--green-hi)] text-[#0C1E3C] text-[13px] font-bold no-underline hover:opacity-95 transition-opacity"
                >
                  <span>Start Health Check</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  href="/how-it-works"
                  onClick={onClose}
                  className="inline-flex items-center justify-center text-[12.5px] font-semibold text-[var(--on-ink-muted)] hover:text-white no-underline py-1"
                >
                  See how onboarding works →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
