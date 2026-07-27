import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageChrome";
import { PageMotion } from "@/components/ui/PageMotion";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_OPERATOR } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms governing use of the RateSorted website and calculators.",
};

export default function TermsPage() {
  return (
    <PageMotion>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Reveal as="header">
          <PageHero
            eyebrow="Legal"
            title="Terms of use"
            description="Last updated: 27 July 2026."
          />
        </Reveal>
        <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
          <Reveal>
            <p>
              By using RateSorted you agree to these terms. If you do not agree, do
              not use the site. RateSorted is operated by {SITE_OPERATOR.tradingName}.
            </p>
          </Reveal>
          <Reveal delayMs={40}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Informational tools only
            </h2>
            <p className="mt-2">
              Calculators and articles are for general information. They are not tax,
              legal, accounting or financial advice. See the{" "}
              <Link href="/disclaimer" className="text-[var(--accent)]">
                disclaimer
              </Link>
              .
            </p>
          </Reveal>
          <Reveal delayMs={80}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Acceptable use
            </h2>
            <p className="mt-2">
              Do not attempt to disrupt the site, scrape in a way that degrades
              service, or misuse content for unlawful purposes.
            </p>
          </Reveal>
          <Reveal delayMs={120}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Intellectual property
            </h2>
            <p className="mt-2">
              Site design, copy and code are owned by {SITE_OPERATOR.tradingName}{" "}
              unless otherwise noted. You may reference results for personal use; do
              not republish substantial content without permission.
            </p>
          </Reveal>
          <Reveal delayMs={160}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Liability
            </h2>
            <p className="mt-2">
              To the fullest extent permitted by law, we are not liable for decisions
              you make based on calculator outputs or articles, or for ad content
              served by third parties.
            </p>
          </Reveal>
          <Reveal delayMs={200}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Contact
            </h2>
            <p className="mt-2">
              Questions about these terms:{" "}
              <a className="text-[var(--accent)]" href={SITE_OPERATOR.mailto}>
                {SITE_OPERATOR.email}
              </a>{" "}
              or use the{" "}
              <Link href="/contact" className="text-[var(--accent)]">
                contact form
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </div>
    </PageMotion>
  );
}
