"use client";

import { useId, useState } from "react";

export type FaqItem = {
  question: string;
  answer: string;
};

export function Faq({ items, title = "FAQ" }: { items: FaqItem[]; title?: string }) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="mt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink)]">
        {title}
      </h2>
      <div className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {items.map((item, i) => {
          const isOpen = open === i;
          const panelId = `${baseId}-panel-${i}`;
          return (
            <div key={item.question} className="faq-item">
              <button
                type="button"
                className="flex w-full items-start justify-between gap-4 py-4 text-left transition-colors hover:text-[var(--accent)]"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="text-sm font-medium text-[var(--ink)] sm:text-base">
                  {item.question}
                </span>
                <span
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center border border-[var(--border)] text-sm text-[var(--muted)] transition-transform ${
                    isOpen ? "rotate-45 border-[var(--accent)] text-[var(--accent)]" : ""
                  }`}
                  aria-hidden
                >
                  +
                </span>
              </button>
              <div
                id={panelId}
                className={`faq-panel ${isOpen ? "faq-panel-open" : ""}`}
              >
                <p className="pb-4 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
