'use client';

<<<<<<< HEAD
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <main id="main-content" tabIndex={-1} className="page-state">
      <h1>Something went wrong</h1>
      <p>We couldn’t load this page. Please try again.</p>
      <button type="button" className="btn btn-primary" onClick={reset}>Try again</button>
    </main>
  );
}
=======
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main style={{ padding: '8rem 1.5rem 4rem', textAlign: 'center', minHeight: '60vh' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '0.75rem' }}>
        Something went wrong
      </h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
        {error.message || 'An unexpected error occurred.'}
      </p>
      <button
        type="button"
        onClick={reset}
        style={{
          padding: '0.75rem 1.5rem',
          borderRadius: '9999px',
          border: 'none',
          background: 'var(--primary-green)',
          color: '#fff',
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        Try Again
      </button>
    </main>
  );
}

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
