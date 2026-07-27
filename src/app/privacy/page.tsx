import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageChrome";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How RateSorted handles privacy, cookies, analytics and Google AdSense.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description="Last updated: 27 July 2026. This policy explains what data this site processes and how advertising works."
      />
      <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Who we are
        </h2>
        <p>
          {/* TODO: Legal entity / operator identity */}
          RateSorted is operated by <strong className="text-[var(--ink)]">TODO: your legal name / trading name</strong>.
          Contact:{" "}
          <a className="text-[var(--accent)]" href="mailto:fujira.studios@gmail.com">
            fujira.studios@gmail.com
          </a>
          .
        </p>

        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Calculator inputs
        </h2>
        <p>
          Numbers you enter into calculators are processed in your browser only.
          They are not transmitted to our servers for storage or calculation.
        </p>

        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Cookies and local storage
        </h2>
        <p>
          We store your preferred currency (EUR/GBP/USD) in browser local
          storage so the symbol persists between visits. This is not used to
          identify you across sites.
        </p>

        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Google AdSense
        </h2>
        <p>
          This site uses Google AdSense to display advertisements. Google may use
          cookies or similar technologies to serve personalised or non-personalised
          ads based on your settings and applicable law (including GDPR in the EU/UK).
        </p>
        <p>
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
        <p>
          Until AdSense is approved and configured, ad units may appear as labelled
          placeholders. No personal ad profile is created by RateSorted itself.
        </p>

        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Analytics
        </h2>
        <p>
          {/* TODO: Document analytics if/when added */}
          TODO: If you add analytics (e.g. Plausible, Fathom, GA4), describe what
          is collected, the legal basis, and retention here.
        </p>

        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Your GDPR rights
        </h2>
        <p>
          If you are in the EEA/UK, you may have rights to access, rectify, erase,
          restrict or object to certain processing, and to lodge a complaint with
          a supervisory authority. Contact the privacy email above to exercise
          these rights where applicable.
        </p>

        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
          Changes
        </h2>
        <p>
          We may update this policy as the site or advertising setup changes.
          The date at the top will be revised when material changes are made.
        </p>
      </div>
    </div>
  );
}
