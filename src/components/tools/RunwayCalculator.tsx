"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/calc/CalculatorShell";
import { FormulaBlock } from "@/components/calc/FormulaBlock";
import { NumberInput } from "@/components/calc/NumberInput";
import { ResultCard } from "@/components/calc/ResultCard";
import { useCurrency } from "@/lib/currency-context";
import { formatNumber } from "@/lib/format";

export function RunwayCalculator() {
  const { money, currency } = useCurrency();
  const [savings, setSavings] = useState(18000);
  const [personal, setPersonal] = useState(2200);
  const [business, setBusiness] = useState(400);
  const [expectedIncome, setExpectedIncome] = useState(500);

  const result = useMemo(() => {
    const burn = personal + business - expectedIncome;
    const months = burn > 0 ? savings / burn : Infinity;
    const points: { month: number; balance: number }[] = [];
    let balance = savings;
    const horizon = Math.min(24, Number.isFinite(months) ? Math.ceil(months) + 1 : 12);
    for (let m = 0; m <= horizon; m++) {
      points.push({ month: m, balance: Math.max(0, balance) });
      balance -= burn;
      if (balance <= 0 && m > 0) break;
    }
    const maxBal = Math.max(...points.map((p) => p.balance), 1);
    return { burn, months, points, maxBal };
  }, [savings, personal, business, expectedIncome]);

  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";
  const width = 320;
  const height = 120;
  const pad = 8;

  return (
    <CalculatorShell
      title="Runway inputs"
      description="Models a gap between contracts: savings divided by net monthly burn."
      inputs={
        <>
          <NumberInput id="savings" label="Current savings" value={savings} onChange={setSavings} prefix={symbol} step={500} />
          <NumberInput id="personal" label="Monthly personal costs" value={personal} onChange={setPersonal} prefix={symbol} step={50} />
          <NumberInput id="business" label="Monthly business costs" value={business} onChange={setBusiness} prefix={symbol} step={25} />
          <NumberInput
            id="income"
            label="Expected income during gap"
            value={expectedIncome}
            onChange={setExpectedIncome}
            prefix={symbol}
            step={50}
            hint="retainers, part-time…"
          />
        </>
      }
      results={
        <>
          <ResultCard
            label="Months of runway"
            value={
              Number.isFinite(result.months)
                ? formatNumber(result.months, { maximumFractionDigits: 1 })
                : "∞"
            }
            subtitle={
              result.burn <= 0
                ? "Burn ≤ 0 — savings not depleting"
                : `net burn ${money(result.burn)} / month`
            }
            emphasis
          />
          <ResultCard label="Monthly net burn" value={money(Math.max(0, result.burn))} />
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              Balance over time
            </p>
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full overflow-visible"
              role="img"
              aria-label="Runway balance chart"
            >
              <rect
                x={0}
                y={0}
                width={width}
                height={height}
                fill="var(--surface-muted)"
              />
              {result.points.map((p, i) => {
                const barW =
                  (width - pad * 2) / Math.max(result.points.length, 1) - 2;
                const x = pad + i * (barW + 2);
                const h =
                  ((p.balance / result.maxBal) * (height - pad * 2)) || 0;
                const y = height - pad - h;
                return (
                  <rect
                    key={p.month}
                    x={x}
                    y={y}
                    width={Math.max(barW, 1)}
                    height={h}
                    fill="var(--accent)"
                    opacity={0.85}
                  />
                );
              })}
            </svg>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Month 0 → {result.points[result.points.length - 1]?.month ?? 0}
            </p>
          </div>
          <FormulaBlock>
            {`monthlyBurn = personal + business − expectedIncome
monthlyBurn = ${personal} + ${business} − ${expectedIncome} = ${formatNumber(result.burn, { maximumFractionDigits: 0 })}
monthsRunway = savings / monthlyBurn = ${savings} / ${formatNumber(result.burn, { maximumFractionDigits: 0 })}
             = ${Number.isFinite(result.months) ? formatNumber(result.months, { maximumFractionDigits: 2 }) : "∞"}`}
          </FormulaBlock>
        </>
      }
    />
  );
}
