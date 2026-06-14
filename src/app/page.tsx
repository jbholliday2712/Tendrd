import { Button } from "@/components/ui/button";
import { CertBadge } from "@/components/ui/cert-badge";
import { TicketCard } from "@/components/ui/ticket-card";
import { VerifiedBadge } from "@/components/ui/verified-badge";

/**
 * Temporary home page. The full landing page is build-order step 11; for now
 * this confirms the design system (tokens, fonts, components) renders.
 */
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-steel">
          Tendrd
        </span>
        <h1 className="text-4xl font-bold text-ink">
          Fire &amp; security tenders, matched.
        </h1>
        <p className="max-w-xl text-text-secondary">
          Facilities managers post tenders for free. Verified, certified
          contractors bid on work matched to their certifications and coverage.
        </p>
      </header>

      <TicketCard className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">
            Fire alarm — annual maintenance
          </h2>
          <span className="font-mono text-xs text-grey">TND-2026-00481</span>
        </div>
        <p className="text-sm text-text-secondary">
          Office building, central Manchester. Quarterly visits required.
        </p>
        <div className="flex flex-wrap gap-2">
          <VerifiedBadge label="SSAIB" />
          <CertBadge label="Fire Alarm" />
          <CertBadge label="Emergency Lighting" />
        </div>
        <div className="flex gap-3">
          <Button variant="primary">Submit bid</Button>
          <Button variant="ghost">View details</Button>
        </div>
      </TicketCard>
    </main>
  );
}
