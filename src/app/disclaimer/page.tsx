import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageChrome";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "RateSorted provides estimates only and does not provide financial, tax or legal advice.",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <PageHero
        eyebrow="Legal"
        title="Disclaimer"
        description="Estimates only — not financial, tax or legal advice."
      />
      <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
        <p>
          RateSorted calculators perform arithmetic based on the inputs you
          provide. They do not know your jurisdiction, contracts, tax elections,
          or personal circumstances.
        </p>
        <p>
          Outputs may be wrong for your situation even when the arithmetic is
          internally consistent. Tax rates, late-payment rules, employment status
          tests and banking fees change and vary by country.
        </p>
        <p>
          Before making pricing, contracting, tax or legal decisions, consult a
          qualified professional in your jurisdiction. Nothing on this site
          creates a client relationship.
        </p>
        <p>
          Third-party advertisements (including Google AdSense) are not
          endorsements.
        </p>
      </div>
    </div>
  );
}
