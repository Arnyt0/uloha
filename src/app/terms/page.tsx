import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageChrome";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms governing use of the RateSorted website and calculators.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        description="Last updated: 27 July 2026."
      />
      <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
        <p>
          By using RateSorted you agree to these terms. If you do not agree, do
          not use the site.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Informational tools only
        </h2>
        <p>
          Calculators and articles are for general information. They are not tax,
          legal, accounting or financial advice. See the disclaimer.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Acceptable use
        </h2>
        <p>
          Do not attempt to disrupt the site, scrape in a way that degrades
          service, or misuse content for unlawful purposes.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Intellectual property
        </h2>
        <p>
          Site design, copy and code are owned by the operator unless otherwise
          noted. You may reference results for personal use; do not republish
          substantial content without permission.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Liability
        </h2>
        <p>
          To the fullest extent permitted by law, we are not liable for decisions
          you make based on calculator outputs or articles, or for ad content
          served by third parties.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Contact
        </h2>
        <p>
          {/* TODO: terms contact */}
          Questions about these terms:{" "}
          <a className="text-[var(--accent)]" href="mailto:fujira.studios@gmail.com">
            fujira.studios@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}
