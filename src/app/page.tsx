// Placeholder home page. The full landing page is build-order step 11.
// For now this renders a minimal branded shell to verify the design tokens
// (colours + the three font families) are wired up correctly.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <span className="font-mono text-xs uppercase tracking-widest text-steel">
        Tendrd v1
      </span>
      <h1 className="text-4xl font-semibold text-ink sm:text-5xl">
        Fire &amp; security tenders, matched.
      </h1>
      <p className="max-w-md text-text-secondary">
        Connecting UK facilities managers with verified, certified contractors.
      </p>
      <span className="rounded-full bg-amber px-4 py-1.5 font-mono text-sm font-medium text-ink">
        Under construction
      </span>
    </main>
  );
}
