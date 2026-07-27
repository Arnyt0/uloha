import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageChrome";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about RateSorted tools, corrections or partnerships.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <PageHero
        eyebrow="Contact"
        title="Say hello"
        description="Corrections, tool ideas and partnership notes are welcome. For privacy requests, see the privacy policy."
      />
      <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
        <p>
          {/* TODO: Insert your real contact email */}
          <strong className="text-[var(--ink)]">Email:</strong>{" "}
          <a
            className="text-[var(--accent)]"
            href="mailto:TODO-replace-with-your-email@example.com"
          >
            TODO-replace-with-your-email@example.com
          </a>
        </p>
        <p>
          Prefer a structured message? Use your mail client with a clear subject
          (e.g. “Correction: late payment calculator”).
        </p>
        <p>
          {/* TODO: Optional postal / company details */}
          <strong className="text-[var(--ink)]">TODO:</strong> Add legal entity
          name and postal address if you operate as a registered business.
        </p>
      </div>
    </div>
  );
}
