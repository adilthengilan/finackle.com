import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { ServiceDetail } from '@/lib/data/services-data';

export function ServiceWhyFinackle({ service }: { service: ServiceDetail }) {
  return (
    <section className="py-16 lg:py-20 bg-[var(--ink)] text-[var(--on-ink)]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-11">
          <div className="lg:col-span-8">
            <span className="lbl" style={{ color: 'var(--green-hi)' }}>
              Why Choose Finackle
            </span>
            <h2
              className="font-bold tracking-[-0.03em] text-white leading-[1.1] mt-3"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)', textWrap: 'balance' }}
            >
              Why UAE business owners trust Finackle with {service.title}.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/#quiz"
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[var(--green-hi)] hover:text-white no-underline transition-colors"
            >
              <span>Check your current finance score</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {service.whyFinackle.map((reason, idx) => (
            <div
              key={idx}
              className="rounded-[22px] bg-[var(--ink-card)] border border-[var(--ink-line)] p-6 flex flex-col gap-3"
            >
              <span className="w-10 h-10 rounded-xl bg-[#1FD6CB]/15 text-[var(--green-hi)] inline-flex items-center justify-center shrink-0">
                <ShieldCheck size={19} aria-hidden="true" />
              </span>
              <h3 className="text-[18px] font-bold text-white leading-snug mt-1">
                {reason.title}
              </h3>
              <p className="text-[14.5px] text-[var(--on-ink-muted)] leading-[1.6]">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
