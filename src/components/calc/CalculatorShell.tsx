"use client";

import type { ReactNode } from "react";

type CalculatorShellProps = {
  title: string;
  description: string;
  inputs: ReactNode;
  results: ReactNode;
};

export function CalculatorShell({
  title,
  description,
  inputs,
  results,
}: CalculatorShellProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)] lg:items-start">
      <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]">
          {title}
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{description}</p>
        <div className="mt-5 space-y-4">{inputs}</div>
      </div>
      <div className="lg:sticky lg:top-20">
        <div className="rounded-sm border border-[var(--accent)]/30 bg-[var(--surface)] p-4 sm:p-6 shadow-[inset_3px_0_0_0_var(--accent)]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Live result
          </p>
          <div className="mt-3 space-y-4">{results}</div>
        </div>
      </div>
    </section>
  );
}
