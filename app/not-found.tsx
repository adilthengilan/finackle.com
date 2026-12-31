import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found | Finackle',
  description: 'The requested page could not be found. Explore Finackle accounting, tax, reporting, and CFO advisory services.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        background: 'var(--bg)',
      }}
    >
      <div className="card" style={{ maxWidth: '520px', textAlign: 'center', padding: '40px' }}>
        <span className="lbl" style={{ justifyContent: 'center' }}>
          404 · Page not found
        </span>
        <h1 style={{ fontSize: '36px', marginTop: '14px' }}>This page could not be found</h1>
        <p style={{ color: 'var(--muted)', marginTop: '12px' }}>
          Explore our outsourced finance, reporting, compliance, and CFO advisory services or take
          the Free Finance Health Check.
        </p>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginTop: '24px',
          }}
        >
          <Link className="btn btn-ink" href="/">
            Go to Finackle home
          </Link>
          <Link className="btn btn-line" href="/#quiz">
            Free Health Check
          </Link>
        </div>
      </div>
    </main>
  );
}
