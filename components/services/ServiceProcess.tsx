import type { ServiceDetail } from '@/lib/data/services-data';

export function ServiceProcess({ service }: { service: ServiceDetail }) {
  return (
    <section className="py-16 lg:py-20 bg-[var(--soft)] border-b border-[var(--line)]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="lbl">Our Process</span>
            <h2
              className="font-bold tracking-[-0.03em] text-[var(--ink)] leading-[1.1] mt-3"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)', textWrap: 'balance' }}
            >
              How we onboard and execute {service.title}.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[16px] text-[var(--muted)] leading-[1.6]">
              A structured four-step workflow designed to eliminate friction from day one and keep every monthly deadline predictable.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {service.processSteps.map((step, idx) => {
            const cleanTitle = step.title.replace(/^\d+\.\s*/, '');
            const isLast = idx === service.processSteps.length - 1;
            return (
              <div
                key={idx}
                className={`rounded-[22px] p-6 lg:p-7 border flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-0.5 ${
                  isLast
                    ? 'bg-[var(--ink)] text-[var(--on-ink)] border-[var(--ink)]'
                    : 'bg-[var(--paper)] text-[var(--fg)] border-[var(--line)]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[12px] font-extrabold tracking-[0.08em] uppercase tabular-nums ${
                      isLast
                        ? 'bg-[#1FD6CB]/20 text-[var(--green-hi)]'
                        : 'bg-[var(--mint)] text-[var(--mint-fg)]'
                    }`}
                  >
                    Step {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3
                  className={`text-[19px] font-bold leading-snug mt-2 ${
                    isLast ? 'text-white' : 'text-[var(--ink)]'
                  }`}
                >
                  {cleanTitle}
                </h3>
                <p
                  className={`text-[14.5px] leading-[1.65] ${
                    isLast ? 'text-[var(--on-ink-muted)]' : 'text-[var(--muted)]'
                  }`}
                >
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
