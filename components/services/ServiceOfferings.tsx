import { Check } from 'lucide-react';
import type { ServiceDetail } from '@/lib/data/services-data';

export function ServiceOfferings({ service }: { service: ServiceDetail }) {
  return (
    <section className="py-16 lg:py-20 bg-[var(--bg)] border-b border-[var(--line)]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="lbl">What We Offer</span>
            <h2
              className="font-bold tracking-[-0.03em] text-[var(--ink)] leading-[1.1] mt-3"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.6rem)', textWrap: 'balance' }}
            >
              Core deliverables inside {service.title}.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[16px] text-[var(--muted)] leading-[1.6]">
              Every engagement is scoped cleanly around practical outputs—giving you clear visibility, reliable timelines, and documented controls.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {service.offerings.map((item, idx) => (
            <div
              key={idx}
              className="rounded-[22px] bg-[var(--paper)] border border-[var(--line)] p-6 lg:p-7 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--green)] hover:shadow-[0_24px_48px_-28px_rgba(12,30,60,0.22)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="w-10 h-10 rounded-xl bg-[var(--mint)] text-[var(--mint-fg)] inline-flex items-center justify-center shrink-0">
                  <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="text-[12px] font-extrabold text-[var(--faint)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-[19px] font-bold text-[var(--ink)] leading-snug mt-1">
                {item.title}
              </h3>
              <p className="text-[15px] text-[var(--muted)] leading-[1.6]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
