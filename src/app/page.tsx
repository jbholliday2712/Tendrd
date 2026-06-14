import { TicketCard } from "@/components/ui/ticket-card";
import { VerifiedBadge } from "@/components/ui/verified-badge";
import { CertBadge } from "@/components/ui/cert-badge";

/**
 * Placeholder home page. The full landing page is build-order step 11.
 * For now this exercises the design tokens, fonts, and shared UI components
 * so the design system can be verified visually.
 */
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-steel">
          Tendrd · v1
        </span>
        <h1 className="text-4xl font-semibold text-ink">
          Fire &amp; security tenders, matched.
        </h1>
        <p className="max-w-prose text-text-secondary">
          UK facilities managers post tenders for free. Verified, certified
          contractors bid on work matched to their coverage and certifications.
        </p>
      </header>

      <TicketCard brackets="always" className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-grey">TND-2026-00481</span>
          <span className="rounded-full bg-amber/15 px-2 py-0.5 font-mono text-xs font-medium text-amber-dark">
            OPEN
          </span>
        </div>
        <h2 className="text-xl font-semibold text-ink">
          Fire alarm maintenance — Manchester office
        </h2>
        <div className="flex flex-wrap gap-2">
          <CertBadge label="fire_alarm" />
          <CertBadge label="emergency_lighting" />
          <VerifiedBadge label="SSAIB" />
        </div>
      </TicketCard>

      <p className="font-mono text-xs text-grey">
        Design system check — build-order step 1 complete.
      </p>
    </main>
  );
}
