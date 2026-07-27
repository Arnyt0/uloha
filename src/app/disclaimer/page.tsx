import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageChrome";
import { PageMotion } from "@/components/ui/PageMotion";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_OPERATOR } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "RateSorted provides estimates only and does not provide financial, tax or legal advice.",
};

export default function DisclaimerPage() {
  return (
    <PageMotion>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Reveal as="header">
          <PageHero
            eyebrow="Legal"
            title="Disclaimer"
            description="Estimates only — not financial, tax or legal advice."
          />
        </Reveal>
        <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
          <Reveal>
            <p>
              RateSorted calculators perform arithmetic based on the inputs you
              provide. They do not know your jurisdiction, contracts, tax elections,
              or personal circumstances.
            </p>
          </Reveal>
          <Reveal delayMs={60}>
            <p>
              Outputs may be wrong for your situation even when the arithmetic is
              internally consistent. Tax rates, late-payment rules, employment status
              tests and banking fees change and vary by country.
            </p>
          </Reveal>
          <Reveal delayMs={120}>
            <p>
              Before making pricing, contracting, tax or legal decisions, consult a
              qualified professional in your jurisdiction. Nothing on this site
              creates a client relationship with {SITE_OPERATOR.tradingName}.
            </p>
          </Reveal>
          <Reveal delayMs={180}>
            <p>
              Third-party advertisements (including Google AdSense) are not
              endorsements. Questions:{" "}
              <a className="text-[var(--accent)]" href={SITE_OPERATOR.mailto}>
                {SITE_OPERATOR.email}
              </a>{" "}
              ·{" "}
              <Link href="/contact" className="text-[var(--accent)]">
                Contact form
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </div>
    </PageMotion>
  );
}
