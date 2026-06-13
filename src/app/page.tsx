export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-steel">
        Tendrd v1
      </span>
      <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Fire &amp; security tenders, matched to verified contractors.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-text-secondary">
        UK facilities managers post tenders for free. Verified, certified fire
        and security contractors bid on work matched to their certifications and
        coverage area.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href="/signup"
          className="inline-flex h-12 items-center justify-center rounded-md bg-amber px-6 font-medium text-ink transition-colors hover:bg-amber-dark"
        >
          Get started
        </a>
        <a
          href="/login"
          className="inline-flex h-12 items-center justify-center rounded-md border border-line bg-paper-2 px-6 font-medium text-ink transition-colors hover:border-steel"
        >
          Sign in
        </a>
      </div>
      <p className="mt-10 font-mono text-xs uppercase tracking-wider text-grey">
        Setup in progress — see PROGRESS.md
      </p>
    </main>
  );
}
