import { Building2 } from 'lucide-react';
import type { ServiceDetail } from '@/lib/data/services-data';

const CARD_TONES = [
  'bg-[#E0F1F1]',
  'bg-[#F1ECE0]',
  'bg-[#E7E8F0]',
  'bg-[#F5E6DE]',
];

export function ServiceTargetSegments({ service }: { service: ServiceDetail }) {
  return (
    <section className="py-16 lg:py-20 bg-[var(--paper)] border-b border-[var(--line)]">
      <div className="wrap">
        <div className="max-w-[44em] mb-11">
          <span className="lbl">Who Needs This Service</span>
          <h2
            className="font-bold tracking-[-0.03em] text-[var(--ink)] leading-[1.1] mt-3"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)', textWrap: 'balance' }}
          >
            Built specifically for these UAE business stages and models.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {service.targetSegments.map((seg, idx) => (
            <div
              key={idx}
              className={`rounded-[22px] border border-[var(--line)] p-6 flex flex-col gap-3 min-h-[220px] transition-transform duration-200 hover:-translate-y-0.5 ${
                CARD_TONES[idx % CARD_TONES.length]
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--paper)] text-[var(--ink)] border border-[var(--line)] inline-flex items-center justify-center shrink-0">
                <Building2 size={18} aria-hidden="true" />
              </div>
              <h3 className="text-[19px] font-bold text-[var(--ink)] leading-snug mt-1">
                {seg.segment}
              </h3>
              <p className="text-[14.5px] text-[var(--muted)] leading-[1.6] mt-auto pt-2">
                {seg.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
