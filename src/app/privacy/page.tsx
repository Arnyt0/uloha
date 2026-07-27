import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageChrome";
import { PageMotion } from "@/components/ui/PageMotion";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_OPERATOR } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How RateSorted handles privacy, cookies, analytics and Google AdSense.",
};

export default function PrivacyPage() {
  return (
    <PageMotion>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Reveal as="header">
          <PageHero
            eyebrow="Legal"
            title="Privacy policy"
            description="Last updated: 27 July 2026. This policy explains what data this site processes and how advertising works."
          />
        </Reveal>
        <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Who we are
            </h2>
            <p className="mt-2">
              RateSorted is operated by{" "}
              <strong className="text-[var(--ink)]">
                {SITE_OPERATOR.tradingName}
              </strong>
              . Contact:{" "}
              <a className="text-[var(--accent)]" href={SITE_OPERATOR.mailto}>
                {SITE_OPERATOR.email}
              </a>
              .
            </p>
          </Reveal>

          <Reveal delayMs={40}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Calculator inputs
            </h2>
            <p className="mt-2">
              Numbers you enter into calculators are processed in your browser only.
              They are not transmitted to our servers for storage or calculation.
            </p>
          </Reveal>

          <Reveal delayMs={60}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Contact form
            </h2>
            <p className="mt-2">
              The contact page opens your own email application with a pre-filled
              message to {SITE_OPERATOR.email}. Message contents are not stored by
              RateSorted servers.
            </p>
          </Reveal>

          <Reveal delayMs={80}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Cookies and local storage
            </h2>
            <p className="mt-2">
              We store your preferred currency (EUR/GBP/USD) in browser local
              storage so the symbol persists between visits. This is not used to
              identify you across sites.
            </p>
          </Reveal>

          <Reveal delayMs={100}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Google AdSense
            </h2>
            <p className="mt-2">
              This site is prepared for Google AdSense advertisements. Google may use
              cookies or similar technologies to serve personalised or non-personalised
              ads based on your settings and applicable law (including GDPR in the EU/UK).
            </p>
            <p className="mt-2">
              Google&apos;s use of advertising cookies enables it and its partners to
              serve ads based on your visits to this site and/or other sites. You can
              opt out of personalised advertising by visiting{" "}
              <a
                className="text-[var(--accent)]"
                href="https://www.google.com/settings/ads"
                rel="noopener noreferrer"
                target="_blank"
              >
                Google Ads Settings
              </a>
              , and learn more in{" "}
              <a
                className="text-[var(--accent)]"
                href="https://policies.google.com/technologies/ads"
                rel="noopener noreferrer"
                target="_blank"
              >
                Google&apos;s advertising policy
              </a>
              .
            </p>
            <p className="mt-2">
              Until AdSense is approved and configured, ad units may appear as labelled
              placeholders. No personal ad profile is created by RateSorted itself.
            </p>
          </Reveal>

          <Reveal delayMs={120}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Analytics
            </h2>
            <p className="mt-2">
              We do not currently run a third-party analytics product on RateSorted.
              If that changes, this section will be updated with what is collected,
              the legal basis, and retention.
            </p>
          </Reveal>

          <Reveal delayMs={140}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Your GDPR rights
            </h2>
            <p className="mt-2">
              If you are in the EEA/UK, you may have rights to access, rectify, erase,
              restrict or object to certain processing, and to lodge a complaint with
              a supervisory authority. Contact{" "}
              <a className="text-[var(--accent)]" href={SITE_OPERATOR.mailto}>
                {SITE_OPERATOR.email}
              </a>{" "}
              to exercise these rights where applicable.
            </p>
          </Reveal>

          <Reveal delayMs={160}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Changes
            </h2>
            <p className="mt-2">
              We may update this policy as the site or advertising setup changes.
              The date at the top will be revised when material changes are made.
            </p>
          </Reveal>
        </div>
      </div>
    </PageMotion>
  );
}
