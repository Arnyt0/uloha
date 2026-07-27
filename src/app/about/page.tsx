import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageChrome";
import { PageMotion } from "@/components/ui/PageMotion";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_OPERATOR } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

export const metadata: Metadata = {
  title: "About",
  description: "Why RateSorted exists and how the calculators are built.",
};

export default function AboutPage() {
  return (
    <PageMotion>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Reveal as="header">
          <PageHero
            eyebrow="About"
            title="Built to show the working"
            description="RateSorted is a suite of freelance and contractor calculators. The point is not a prettier widget — it is arithmetic you can verify."
          />
        </Reveal>

        <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
          <Reveal>
            <p>
              Freelancers are asked to invent rates, day rates and project fees with
              incomplete information. Most online calculators hide the formula or
              treat utilisation as 100%. That produces confident nonsense.
            </p>
          </Reveal>
          <Reveal delayMs={60}>
            <p>
              Every tool here prints the substituted formula under the result. If a
              number looks wrong, you can see which input drove it. That is also
              what trustworthy finance content needs: transparent maths, honest
              limits, and worked examples.
            </p>
          </Reveal>
          <Reveal delayMs={100} variant="scale">
            <div className="border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[5px_5px_0_0_var(--accent-soft)]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                Who runs this
              </p>
              <p className="mt-2 text-[var(--ink)]">
                RateSorted is published by{" "}
                <strong>{SITE_OPERATOR.tradingName}</strong>. Contact:{" "}
                <a
                  className="text-[var(--accent)]"
                  href={SITE_OPERATOR.mailto}
                >
                  {SITE_OPERATOR.email}
                </a>
                .
              </p>
              <p className="mt-2">
                The site is maintained to help freelancers and contractors price
                work with clear assumptions — not to replace an accountant or
                solicitor.
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={140}>
            <p>
              The calculators run entirely in your browser. There is no account
              system and no server-side storage of the numbers you type.
            </p>
          </Reveal>
          <Reveal delayMs={180}>
            <p>
              Start with the{" "}
              <Link
                href="/tools/freelance-hourly-rate"
                className="text-[var(--accent)]"
              >
                hourly rate calculator
              </Link>{" "}
              or browse all {TOOLS.length} tools from the homepage.
            </p>
          </Reveal>
        </div>
      </div>
    </PageMotion>
  );
}
