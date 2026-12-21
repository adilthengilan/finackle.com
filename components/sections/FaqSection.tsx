import { FAQ_ITEMS } from '@/lib/data/finackle-content';

export function FaqSection() {
  return (
    <section className="s" id="faq" style={{ paddingTop: '0' }}>
      <div className="wrap fgrid">
        <div>
          <span className="lbl">FAQ</span>
          <h2 style={{ fontSize: 'clamp(32px,4vw,46px)', lineHeight: 1.06, marginTop: '16px' }}>
            Questions before we talk
          </h2>
        </div>
        <div className="faqs">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} open={item.defaultOpen}>
              <summary>
                {item.question}
                <span className="pm" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>
                {item.answer}
                {item.link && (
                  <>
                    {' '}
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--green)', fontWeight: 700, textDecoration: 'underline' }}
                    >
                      {item.link.label}
                    </a>
                    .
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
