import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="page-state">
      <h1>Page not found</h1>
      <p>The page you’re looking for may have moved.</p>
      <Link href="/" className="btn btn-primary">Back to home</Link>
    </main>
  );
}
