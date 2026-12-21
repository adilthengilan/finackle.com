'use client';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
          Something went wrong
        </span>
        <h1 style={{ fontSize: '32px', marginTop: '14px' }}>Unable to load this view</h1>
        <p style={{ color: 'var(--muted)', marginTop: '12px' }}>
          Please refresh the page or return to the Finackle homepage.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
          <button type="button" className="btn btn-ink" onClick={() => reset()}>
            Try again
          </button>
          <a className="btn btn-line" href="/">
            Back home
          </a>
        </div>
      </div>
    </main>
  );
}
