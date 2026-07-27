"use client";

type ResultCardProps = {
  label: string;
  value: string;
  subtitle?: string;
  emphasis?: boolean;
  warn?: boolean;
};

export function ResultCard({
  label,
  value,
  subtitle,
  emphasis = false,
  warn = false,
}: ResultCardProps) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
        {label}
      </p>
      <p
        className={`mt-1 font-[family-name:var(--font-display)] font-semibold tabular-nums ${
          warn
            ? "text-[var(--danger)]"
            : emphasis
              ? "text-3xl text-[var(--ink)] sm:text-4xl"
              : "text-xl text-[var(--ink)]"
        }`}
      >
        {value}
      </p>
      {subtitle ? (
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{subtitle}</p>
      ) : null}
    </div>
  );
}
