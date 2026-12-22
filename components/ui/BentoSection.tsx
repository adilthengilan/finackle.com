'use client';

export function BentoSection({
  pill = 'FINANCE EXCELLENCE',
  title = 'Why growing businesses choose Finackle',
  subtitle = 'Outsourced accounting, reporting, and advisory that set the standard for UAE companies.',
}: {
  pill?: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="s" style={{ backgroundColor: 'var(--bg)', paddingBlock: '80px' }}>
      <div className="wrap">
        <div style={{ textAlign: 'center', maxWidth: '42em', margin: '0 auto 56px' }}>
          <span className="pilltag" style={{ marginBottom: '14px', display: 'inline-flex' }}>
            <i />
            {pill}
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 4.2vw, 48px)', letterSpacing: '-0.03em', lineHeight: '1.1' }}>
            {title}
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '17px', marginTop: '14px' }}>
            {subtitle}
          </p>
        </div>

        {/* Bento Grid Container */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '20px',
          }}
          className="bento-grid"
        >
          {/* Card 1: Tall Left Card */}
          <div
            style={{
              gridColumn: 'span 4',
              backgroundColor: 'var(--paper)',
              border: '1px solid var(--line)',
              borderRadius: '28px',
              padding: '36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow)',
            }}
            className="bento-card-1"
          >
            <div>
              <div
                style={{
                  width: '100%',
                  height: '240px',
                  borderRadius: '20px',
                  backgroundColor: 'var(--soft)',
                  overflow: 'hidden',
                  position: 'relative',
                  marginBottom: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--line)',
                }}
              >
                <div style={{ textAlign: 'center', padding: '20px' }}>
                  <span className="tiny" style={{ color: 'var(--green)' }}>Scheduled Rhythm</span>
                  <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--ink)', marginTop: '6px' }}>Target Close</div>
                  <small style={{ color: 'var(--faint)' }}>Agreed monthly delivery date</small>
                </div>
              </div>
              <h3 style={{ fontSize: '23px', letterSpacing: '-0.02em', lineHeight: '1.25', color: 'var(--ink)' }}>
                Reliable books &amp; master reporting delivered on schedule.
              </h3>
            </div>
            <div style={{ marginTop: '32px' }}>
              <a className="btn btn-ink" href="/services">
                Explore Services <svg width="18" height="18" aria-hidden="true"><use href="#arr"/></svg>
              </a>
            </div>
          </div>

          {/* Right Column Stack */}
          <div
            style={{
              gridColumn: 'span 8',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
            className="bento-right"
          >
            {/* Top Row: Two Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '20px',
              }}
              className="bento-top-row"
            >
              {/* Card 2: Partnership Handshake */}
              <div
                style={{
                  backgroundColor: 'var(--paper)',
                  border: '1px solid var(--line)',
                  borderRadius: '28px',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <div
                  style={{
                    height: '130px',
                    borderRadius: '16px',
                    backgroundColor: 'var(--mint)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                    color: 'var(--mint-fg)',
                    fontWeight: 800,
                    fontSize: '18px',
                  }}
                >
                  🤝 UAE Founders &amp; CFOs
                </div>
                <h3 style={{ fontSize: '20px', letterSpacing: '-0.02em', color: 'var(--ink)' }}>
                  Trusted by growing businesses across UAE free zones and mainland.
                </h3>
              </div>

              {/* Card 3: 50% / Stat */}
              <div
                style={{
                  backgroundColor: 'var(--paper)',
                  border: '1px solid var(--line)',
                  borderRadius: '28px',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <div style={{ fontSize: '42px', fontWeight: 800, color: 'var(--green)', lineHeight: 1 }}>
                  Ready
                </div>
                <h3 style={{ fontSize: '20px', letterSpacing: '-0.02em', color: 'var(--ink)', marginTop: '16px' }}>
                  Structured, audit-ready financial records and compliance preparation.
                </h3>
              </div>
            </div>

            {/* Bottom Wide Card */}
            <div
              style={{
                backgroundColor: 'var(--paper)',
                border: '1px solid var(--line)',
                borderRadius: '28px',
                padding: '36px',
                display: 'grid',
                gridTemplateColumns: '1.2fr 0.8fr',
                gap: '24px',
                alignItems: 'center',
                boxShadow: 'var(--shadow)',
              }}
              className="bento-wide-card"
            >
              <div>
                <span className="tiny" style={{ color: 'var(--green)' }}>Strategic Clarity</span>
                <h3 style={{ fontSize: '24px', letterSpacing: '-0.02em', color: 'var(--ink)', marginTop: '8px', lineHeight: '1.25' }}>
                  Transforms your financial data into a clear strategic advantage.
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '15px', marginTop: '10px' }}>
                  Move from looking backward at compliance to planning forward with robust cash flow forecasts.
                </p>
              </div>
              <div
                data-nosnippet=""
                style={{
                  height: '140px',
                  borderRadius: '18px',
                  backgroundColor: 'var(--ink)',
                  color: 'var(--on-ink)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '16px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--green-hi)' }}>Sample View</div>
                <small style={{ color: 'var(--on-ink-muted)', marginTop: '4px' }}>Illustrative cash runway view</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @media (max-width: 900px) {
          .bento-grid {
            display: flex !important;
            flex-direction: column !important;
          }
          .bento-card-1, .bento-right {
            width: 100% !important;
          }
          .bento-top-row {
            grid-template-columns: 1fr !important;
          }
          .bento-wide-card {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
