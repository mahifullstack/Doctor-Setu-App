export default function GlobalLoading() {
  return (
    <main id="main-content" tabIndex={-1} className="page-loading" aria-busy="true">
      <span className="page-loading-spinner" aria-hidden="true" />
      <span>Loading Doctor Setu...</span>
    </main>
  );
}

