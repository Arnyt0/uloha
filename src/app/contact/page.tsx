import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/ui/PageChrome";
import { PageMotion } from "@/components/ui/PageMotion";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_OPERATOR } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about RateSorted tools, corrections or partnerships.",
};

export default function ContactPage() {
  return (
    <PageMotion>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Reveal as="header">
          <PageHero
            eyebrow="Contact"
            title="Say hello"
            description={`Corrections, tool ideas and partnership notes are welcome. Reach ${SITE_OPERATOR.tradingName} at ${SITE_OPERATOR.email}.`}
          />
        </Reveal>
        <Reveal delayMs={80}>
          <ContactForm />
        </Reveal>
        <Reveal delayMs={140} className="mt-8 text-sm text-[var(--ink-soft)]">
          <p>
            Privacy requests: see the{" "}
            <Link href="/privacy" className="text-[var(--accent)]">
              privacy policy
            </Link>
            . Estimates only — see the{" "}
            <Link href="/disclaimer" className="text-[var(--accent)]">
              disclaimer
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </PageMotion>
  );
}
