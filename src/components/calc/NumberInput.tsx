"use client";

type NumberInputProps = {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  hint?: string;
};

export function NumberInput({
  id,
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  prefix,
  suffix,
  hint,
}: NumberInputProps) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-[var(--ink)]">{label}</span>
        {hint ? <span className="text-xs text-[var(--muted)]">{hint}</span> : null}
      </span>
      <span className="flex items-stretch overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)] transition focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_3px_var(--accent-soft)]">
        {prefix ? (
          <span className="flex items-center bg-[var(--surface-muted)] px-3 text-sm text-[var(--muted)]">
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          className="w-full min-w-0 bg-transparent px-3 py-2.5 text-base text-[var(--ink)] outline-none transition"
          value={Number.isFinite(value) ? value : ""}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const next = e.target.valueAsNumber;
            onChange(Number.isFinite(next) ? next : 0);
          }}
        />
        {suffix ? (
          <span className="flex items-center bg-[var(--surface-muted)] px-3 text-sm text-[var(--muted)]">
            {suffix}
          </span>
        ) : null}
      </span>
    </label>
  );
}
