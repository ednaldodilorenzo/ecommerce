export function BootstrapError() {
  return (
    <main className="mx-auto max-w-lg p-8">
      <h1 className="text-2xl font-semibold">Authentication unavailable</h1>
      <p className="mt-4 text-sm text-muted">
        Check the Keycloak environment settings and service availability, then
        reload this page.
      </p>
      <button
        className="mt-6 rounded-control bg-primary px-5 py-3 text-white"
        onClick={() => window.location.reload()}
      >
        Try again
      </button>
    </main>
  );
}
