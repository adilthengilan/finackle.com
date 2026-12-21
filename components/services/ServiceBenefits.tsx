import { Sparkles } from 'lucide-react';
import type { ServiceDetail } from '@/lib/data/services-data';

export function ServiceBenefits({ service }: { service: ServiceDetail }) {
  return (
    <section className="py-16 lg:py-20 bg-[var(--bg)] border-b border-[var(--line)]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="lbl">Business Impact</span>
            <h2
              className="font-bold tracking-[-0.03em] text-[var(--ink)] leading-[1.1] mt-3"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', textWrap: 'balance' }}
            >
              The tangible benefits of structured {service.title}.
            </h2>
            <p className="text-[15.5px] text-[var(--muted)] leading-[1.65] mt-4">
              Clean finance operations pay for themselves through faster leadership decisions, lower compliance exposure, and stronger cash control.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {service.benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="rounded-[22px] bg-[var(--paper)] border border-[var(--line)] p-6 lg:p-7 flex flex-col gap-3"
              >
                <span className="w-10 h-10 rounded-xl bg-[var(--mint)] text-[var(--mint-fg)] inline-flex items-center justify-center shrink-0">
                  <Sparkles size={18} aria-hidden="true" />
                </span>
                <h3 className="text-[19px] font-bold text-[var(--ink)] leading-snug mt-1">
                  {benefit.title}
                </h3>
                <p className="text-[15px] text-[var(--muted)] leading-[1.6]">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
