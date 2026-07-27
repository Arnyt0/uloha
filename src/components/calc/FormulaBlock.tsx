"use client";

export function FormulaBlock({ children }: { children: string }) {
  return (
    <div className="rounded-sm border border-[var(--border)] bg-[var(--surface-muted)] p-3">
      <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
        Formula used
      </p>
      <code className="block whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-[var(--ink-soft)]">
        {children}
      </code>
    </div>
  );
}
