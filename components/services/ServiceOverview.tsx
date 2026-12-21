import { AlertCircle, CheckCircle2 } from 'lucide-react';
import type { ServiceDetail } from '@/lib/data/services-data';

export function ServiceOverview({ service }: { service: ServiceDetail }) {
  return (
    <section className="py-16 lg:py-20 bg-[var(--paper)] border-b border-[var(--line)]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative Breakdown */}
          <div className="lg:col-span-7">
            <span className="lbl">Service Overview</span>
            <h2
              className="font-bold tracking-[-0.03em] text-[var(--ink)] leading-[1.12] mt-3"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              Understanding {service.title} and how it protects your business.
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6">
              <div className="rounded-2xl bg-[var(--bg)] border border-[var(--line)] p-6">
                <div className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[var(--green)] mb-2">
                  What This Service Covers
                </div>
                <p className="text-[16px] text-[var(--fg)] leading-[1.65]">
                  {service.overview.whatItIs}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-[var(--bg)] border border-[var(--line)] p-6">
                  <div className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[var(--ink)] mb-2">
                    Why Businesses Need It
                  </div>
                  <p className="text-[15px] text-[var(--muted)] leading-[1.65]">
                    {service.overview.whyBusinessesNeedIt}
                  </p>
                </div>

                <div className="rounded-2xl bg-[var(--mint)]/45 border border-[var(--line)] p-6">
                  <div className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[var(--mint-fg)] mb-2">
                    How Finackle Delivers It
                  </div>
                  <p className="text-[15px] text-[var(--fg)] leading-[1.65]">
                    {service.overview.howFinackleProvidesIt}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Common Problems Solved Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[24px] bg-[var(--bg)] border border-[var(--line)] p-7 lg:p-8 shadow-[0_20px_40px_-28px_rgba(12,30,60,0.2)]">
              <div className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[var(--amber)] mb-3">
                <AlertCircle size={16} aria-hidden="true" />
                <span>Problems This Service Solves</span>
              </div>
              <h3 className="text-[21px] font-bold text-[var(--ink)] leading-snug">
                Common gaps we fix for UAE founders
              </h3>
              <p className="text-[14.5px] text-[var(--muted)] mt-2 leading-relaxed">
                Resolving these operational bottlenecks restores financial confidence and eliminates compliance guesswork.
              </p>

              <ul className="list-none p-0 mt-6 flex flex-col gap-3.5">
                {service.overview.problemsSolved.map((problem, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--paper)] border border-[var(--line)]"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-[var(--green)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] font-semibold text-[var(--fg)] leading-snug">
                      {problem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
