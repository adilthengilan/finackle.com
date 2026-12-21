'use client';

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: '“Finackle completely transformed our financial visibility! The monthly management packs and 13-week cash forecasts are spot-on, and I’ve discovered insights I never would have found otherwise.”',
      name: 'Rashed Al Maktoum',
      role: 'E-commerce Founder, Dubai',
    },
    {
      quote: '“Finally, a finance partner that truly understands my business model. The personalized curation of our reporting saves us hours every month and always delivers amazing clarity.”',
      name: 'Sarah Chen',
      role: 'Managing Director, SaaS & Services',
    },
    {
      quote: '“The quality of financial recommendations is incredible. Every payroll and VAT review managed through Finackle has become a staple in our operational rhythm.”',
      name: 'Maria Santos',
      role: 'F&B Group Owner, Abu Dhabi',
    },
    {
      quote: '“Finackle’s team knows my business better than I do! It’s like having a personal CFO who is always available and never misses a compliance deadline.”',
      name: 'Tariq Al Hashimi',
      role: 'Trading & Distribution CEO',
    },
  ];

  return (
    <section className="s" style={{ backgroundColor: 'var(--soft)', borderTop: '1px solid var(--line)', paddingBlock: '80px' }}>
      <div className="wrap">
        <div style={{ textAlign: 'center', maxWidth: '42em', margin: '0 auto 56px' }}>
          <span className="pilltag" style={{ marginBottom: '14px', display: 'inline-flex' }}>
            <i></i>
            TESTIMONIALS
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 4.2vw, 48px)', letterSpacing: '-0.03em', lineHeight: '1.1' }}>
            What our clients say
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '17px', marginTop: '14px' }}>
            Hear from UAE business leaders who trust Finackle for their most important financial decisions.
          </p>
        </div>

        {/* 4 Testimonial Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '20px',
          }}
          className="testimonials-grid"
        >
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--paper)',
                border: '1px solid var(--line)',
                borderRadius: '24px',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow)',
              }}
            >
              <p style={{ fontSize: '15.5px', color: 'var(--fg)', lineHeight: '1.65', marginBottom: '28px', fontStyle: 'italic' }}>
                {t.quote}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderTop: '1px solid var(--line)', paddingTop: '16px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--mint)',
                    color: 'var(--mint-fg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '15px',
                    flex: 'none',
                  }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <b style={{ display: 'block', fontSize: '15px', color: 'var(--ink)' }}>{t.name}</b>
                  <small style={{ fontSize: '12.5px', color: 'var(--faint)', fontWeight: 600 }}>{t.role}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        @media (max-width: 1024px) {
          .testimonials-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 640px) {
          .testimonials-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
