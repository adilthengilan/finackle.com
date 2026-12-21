import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SERVICES_DATA, type ServiceDetail } from '@/lib/data/services-data';
import { SITE_CONFIG } from '@/lib/config/site';

export function ServiceCTA({ service }: { service: ServiceDetail }) {
  const relatedServices = SERVICES_DATA.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <section className="py-16 lg:py-20 bg-[var(--bg)]">
      <div className="wrap">
        <div className="rounded-[28px] bg-[var(--ink)] text-[var(--on-ink)] p-8 sm:p-10 lg:p-14 relative overflow-hidden">
          <div className="max-w-[44em] relative z-10">
            <span className="lbl" style={{ color: 'var(--green-hi)' }}>
              Get Started With Finackle
            </span>
            <h2
              className="font-bold tracking-[-0.03em] text-white leading-[1.08] mt-3"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)', textWrap: 'balance' }}
            >
              Let&apos;s build a stronger financial future for your business.
            </h2>
            <p className="text-[16px] lg:text-[17.5px] text-[var(--on-ink-muted)] leading-[1.65] mt-4 max-w-[38em]">
              Speak with our UAE finance team about scoping {service.title} around your entity structure, transaction volume, and monthly goals.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-7">
              <Link href="/contact" className="btn btn-mint whitespace-nowrap">
                <span>Book a Consultation</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[52px] px-6 rounded-full border border-[var(--ink-line)] bg-[var(--ink-card)] text-white font-bold text-[15px] no-underline hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <MessageCircle size={17} className="text-[var(--green-hi)]" aria-hidden="true" />
                <span>Contact Finackle on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Internal SEO Cross-Links to Related Services */}
          <div className="mt-10 pt-7 border-t border-[var(--ink-line)] relative z-10">
            <div className="text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[var(--on-ink-muted)] mb-3.5">
              Related Finackle Services
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="rounded-xl bg-[var(--ink-card)] border border-[var(--ink-line)] px-4 py-3 no-underline hover:border-[var(--green-hi)] transition-colors flex items-center justify-between gap-2"
                >
                  <span className="text-[14px] font-bold text-white leading-snug">
                    {rel.title}
                  </span>
                  <ArrowRight size={14} className="text-[var(--green-hi)] shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
