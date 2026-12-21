import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ServiceDetail } from '@/lib/data/services-data';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ServiceIcon } from '@/components/layout/ServiceIcon';

export function ServiceHero({ service }: { service: ServiceDetail }) {
  return (
    <section className="service-hero border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="wrap py-12 lg:py-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: service.title },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2.5 text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-[var(--green)] mb-3">
              <span className="w-7 h-7 rounded-lg bg-[var(--mint)] text-[var(--mint-fg)] inline-flex items-center justify-center shrink-0">
                <ServiceIcon name={service.iconName} size={15} />
              </span>
              <span>{service.categoryGroup}</span>
              <span className="text-[var(--line)]" aria-hidden="true">
                ·
              </span>
              <span className="text-[var(--faint)] normal-case tracking-normal font-semibold">
                {service.title}
              </span>
            </div>

            <h1
              className="font-bold tracking-[-0.035em] text-[var(--ink)] leading-[1.07]"
              style={{ fontSize: 'clamp(2.05rem, 3.9vw, 3.35rem)', textWrap: 'balance' }}
            >
              {service.heroHeading}
            </h1>

            <p className="text-[18px] lg:text-[20px] font-bold text-[var(--ink)]/90 leading-[1.4] mt-4 max-w-[36em]">
              {service.heroSubtitle}
            </p>

            <p className="text-[16.5px] lg:text-[17.5px] text-[var(--muted)] leading-[1.65] mt-3.5 max-w-[40em]">
              {service.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <Link href="/contact" className="btn btn-ink whitespace-nowrap">
                <span>Book a Consultation</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/services" className="btn btn-line whitespace-nowrap">
                <span>Explore Our Services</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 pt-5 border-t border-[var(--line)] text-[13.5px] font-semibold text-[var(--muted)]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[var(--green)] shrink-0" aria-hidden="true" />
                <span>Built for UAE Mainland & Free Zones</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[var(--green)] shrink-0" aria-hidden="true" />
                <span>Dedicated Finance Team</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[var(--green)] shrink-0" aria-hidden="true" />
                <span>Structured Monthly Cadence</span>
              </span>
            </div>
          </div>

          {/* Right Service-Specific Photography */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-[24px] overflow-hidden border border-[var(--line)] bg-[var(--paper)] shadow-[0_24px_50px_-24px_rgba(12,30,60,0.28)]">
              <Image
                src={service.heroImage}
                alt={service.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C1E3C]/85 via-[#0C1E3C]/40 to-transparent px-5 py-4 pt-12">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[var(--green-hi)]">
                  {service.category}
                </div>
                <p className="text-[14px] font-bold text-white leading-snug mt-0.5">
                  {service.title} — Finackle UAE Advisory
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
