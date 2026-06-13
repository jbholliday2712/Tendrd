import { TicketCard } from "@/components/ui/TicketCard";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { CertBadge } from "@/components/ui/CertBadge";

/**
 * Temporary home page. The full landing page is build-order step 11;
 * for now this verifies the design tokens, fonts and shared UI components
 * render correctly. It will be replaced.
 */
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-steel">
        Tendrd v1 · scaffold
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-ink">
        Fire &amp; security tenders, matched.
      </h1>
      <p className="mt-4 max-w-xl text-text-secondary">
        Facilities managers post tenders for free. Verified, certified
        contractors bid on work matched to their coverage and specialisms.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <TicketCard>
          <p className="font-mono text-xs text-grey">TND-2026-00481</p>
          <h2 className="mt-1 text-lg font-medium text-ink">
            Fire alarm maintenance — Manchester office
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Annual service contract, BS 5839 compliant.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <CertBadge label="SSAIB" />
            <CertBadge label="BAFE" />
          </div>
        </TicketCard>

        <TicketCard alwaysBracketed>
          <h2 className="text-lg font-medium text-ink">Acme Fire &amp; Security</h2>
          <p className="mt-1 text-sm text-text-secondary">Regional · NW England</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <VerifiedBadge label="SSAIB" />
          </div>
        </TicketCard>
      </div>
    </main>
  );
}
