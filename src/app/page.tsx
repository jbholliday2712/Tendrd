import { TicketCard, VerifiedBadge, CertBadge } from "@/components/ui";

// Temporary placeholder home page. It exercises the design-system tokens and
// shared components so the setup can be visually verified. The real landing
// page is build-order step 11.
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-steel">
        Design system check
      </p>
      <h1 className="mt-2 text-4xl font-semibold text-ink">Tendrd</h1>
      <p className="mt-3 text-text-secondary">
        Verified fire &amp; security tenders for UK facilities managers.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <TicketCard brackets="always">
          <span className="font-mono text-xs text-grey">TND-2026-00481</span>
          <h2 className="mt-1 text-lg font-semibold text-ink">
            Fire alarm maintenance
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Quarterly servicing across a retail estate in Manchester.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <CertBadge label="SSAIB" />
            <CertBadge label="BAFE" />
          </div>
        </TicketCard>

        <TicketCard>
          <h2 className="text-lg font-semibold text-ink">Acme Fire Ltd</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Regional contractor · Greater Manchester
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <VerifiedBadge label="SSAIB" />
            <CertBadge label="CCTV" />
            <CertBadge label="Access Control" />
          </div>
          <button className="mt-4 rounded-md bg-amber px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-amber-dark">
            View profile
          </button>
        </TicketCard>
      </div>
    </main>
  );
}
