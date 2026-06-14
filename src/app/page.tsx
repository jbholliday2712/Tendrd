export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <span className="font-mono text-xs uppercase tracking-widest text-steel">
        Tendrd · v1
      </span>
      <h1 className="text-4xl font-semibold text-ink sm:text-5xl">
        Verified fire &amp; security contractors,
        <br />
        matched to your tenders.
      </h1>
      <p className="max-w-md text-text-secondary">
        Project scaffold ready. Landing page and flows are being built — see
        BUILD_BRIEF.md for the plan.
      </p>
    </main>
  );
}
