import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{ padding: '8rem 1.5rem 4rem', textAlign: 'center', minHeight: '60vh' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', marginBottom: '0.5rem' }}>
        404 — Page Not Found
      </h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          borderRadius: '9999px',
          background: 'var(--primary-green)',
          color: '#fff',
          fontWeight: 700,
        }}
      >
        Back to Home
      </Link>
    </main>
  );
}

