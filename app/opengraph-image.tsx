import { ImageResponse } from 'next/og';
import fs from 'node:fs';
import path from 'node:path';
import { SITE_CONFIG } from '@/lib/config/site';
export const dynamic = 'force-static';
export const runtime = 'nodejs';
export const alt = 'Finackle — Outsourced Accounting, Tax & CFO Advisory in UAE';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

function loadLogoDataUrl(): string | null {
  try {
    const logoPath = path.join(process.cwd(), 'public', 'finackle-logo.png');
    const buf = fs.readFileSync(logoPath);
    return `data:image/png;base64,${buf.toString('base64')}`;
  } catch {
    return null;
  }
}

export default function OpenGraphImage() {
  const logoSrc = loadLogoDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #142F55 0%, #0C1E3C 100%)',
          padding: '64px 72px',
          color: '#F3F8F6',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          {logoSrc ? (
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                background: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logoSrc} alt="Finackle" width={34} height={46} style={{ objectFit: 'contain' }} />
            </div>
          ) : null}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
              Finackle
            </span>
            <span style={{ fontSize: '15px', fontWeight: 600, color: '#1FD6CB', letterSpacing: '0.08em' }}>
              FINACKLE F.Z.E. · UAE
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '56px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            Outsourced finance, accounting &amp; CFO support for growing UAE businesses.
          </div>
          <div style={{ fontSize: '24px', color: '#BACADF', lineHeight: 1.4 }}>
            Bookkeeping · Financial Reporting · VAT &amp; Corporate Tax · Payroll &amp; WPS · CFO Advisory
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(243,248,246,0.2)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#BACADF',
          }}
        >
          <span>finackle.com</span>
          <span style={{ color: '#1FD6CB', fontWeight: 700 }}>{SITE_CONFIG.email} · {SITE_CONFIG.whatsappDisplay}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
