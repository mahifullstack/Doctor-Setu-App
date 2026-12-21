'use client';

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <main id="main-content" tabIndex={-1} className="page-state">
      <h1>Something went wrong</h1>
      <p>We couldn’t load this page. Please try again.</p>
      <button type="button" className="btn btn-primary" onClick={reset}>Try again</button>
    </main>
  );
}
