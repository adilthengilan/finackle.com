export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
}

/**
 * Populate with verified client testimonials when available.
 * Section stays hidden while empty so no placeholder or invented names are rendered.
 */
export const TESTIMONIALS_LIST: TestimonialItem[] = [];

export function TestimonialsSection() {
  if (TESTIMONIALS_LIST.length === 0) return null;

  return (
    <section
      className="s"
      id="testimonials"
      style={{ backgroundColor: 'var(--soft)', borderTop: '1px solid var(--line)', paddingBlock: '80px' }}
    >
      <div className="wrap">
        <div style={{ textAlign: 'center', maxWidth: '42em', margin: '0 auto 56px' }}>
          <span className="pilltag" style={{ marginBottom: '14px', display: 'inline-flex' }}>
            <i />
            TESTIMONIALS
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 4.2vw, 48px)', letterSpacing: '-0.03em', lineHeight: '1.1' }}>
            What our clients say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS_LIST.map((t) => (
            <div
              key={`${t.name}-${t.role}`}
              className="card p-7 flex flex-col justify-between gap-6"
            >
              <p className="text-[15.5px] text-[var(--fg)] leading-relaxed italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="border-t border-[var(--line)] pt-4">
                <b className="block text-[15px] text-[var(--ink)]">{t.name}</b>
                <small className="text-[12.5px] text-[var(--faint)] font-semibold">{t.role}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
