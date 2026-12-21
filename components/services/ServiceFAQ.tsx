'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import type { ServiceDetail } from '@/lib/data/services-data';

export function ServiceFAQ({ service }: { service: ServiceDetail }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!service.faqs || service.faqs.length === 0) return null;

  return (
    <section className="py-16 lg:py-20 bg-[var(--paper)] border-b border-[var(--line)]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="lbl">Service FAQ</span>
            <h2
              className="font-bold tracking-[-0.03em] text-[var(--ink)] leading-[1.1] mt-3"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.45rem)', textWrap: 'balance' }}
            >
              Common questions about {service.title}.
            </h2>
            <p className="text-[15.5px] text-[var(--muted)] leading-[1.65] mt-4">
              Need clarity on how this service integrates with your current software, entity setup, or reporting cadence? Explore answers below or speak directly with an advisor.
            </p>
            <div className="mt-6">
              <Link
                href="/faq"
                className="text-[14px] font-bold text-[var(--green)] hover:text-[var(--ink)] no-underline transition-colors"
              >
                Browse all Finackle FAQs →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              const panelId = `svc-faq-panel-${idx}`;
              const triggerId = `svc-faq-trigger-${idx}`;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-[var(--bg)] border-[var(--green)]'
                      : 'bg-[var(--paper)] border-[var(--line)] hover:border-[var(--green)]/60'
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 lg:px-6 lg:py-5 bg-transparent border-0 cursor-pointer"
                  >
                    <span className="text-[16.5px] lg:text-[17px] font-bold text-[var(--ink)] leading-snug">
                      {faq.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'bg-[var(--ink)] text-white rotate-180'
                          : 'bg-[var(--soft)] text-[var(--ink)]'
                      }`}
                    >
                      <ChevronDown size={17} aria-hidden="true" />
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 lg:px-6 lg:pb-6 text-[15px] text-[var(--muted)] leading-[1.68]">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
