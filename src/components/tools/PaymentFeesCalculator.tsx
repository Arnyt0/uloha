"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/calc/CalculatorShell";
import { FormulaBlock } from "@/components/calc/FormulaBlock";
import { NumberInput } from "@/components/calc/NumberInput";
import { ResultCard } from "@/components/calc/ResultCard";
import { useCurrency } from "@/lib/currency-context";
import { formatNumber } from "@/lib/format";

type Provider = {
  id: string;
  name: string;
  pct: number;
  fixed: number;
  spread: number;
};

const DEFAULTS: Provider[] = [
  { id: "paypal", name: "PayPal", pct: 2.9, fixed: 0.35, spread: 4.0 },
  { id: "wise", name: "Wise", pct: 0.57, fixed: 0.8, spread: 0.5 },
  { id: "payoneer", name: "Payoneer", pct: 1.0, fixed: 0, spread: 2.0 },
  { id: "wire", name: "Bank wire", pct: 0, fixed: 25, spread: 1.5 },
];

export function PaymentFeesCalculator() {
  const { money, currency } = useCurrency();
  const [amount, setAmount] = useState(3000);
  const [providers, setProviders] = useState(DEFAULTS);

  const ranked = useMemo(() => {
    const rows = providers.map((p) => {
      const net =
        amount * (1 - p.pct / 100) - p.fixed - amount * (p.spread / 100);
      const cost = amount - net;
      return { ...p, net, cost };
    });
    rows.sort((a, b) => b.net - a.net);
    const best = rows[0]?.net ?? 0;
    return rows.map((r) => ({ ...r, vsBest: best - r.net }));
  }, [amount, providers]);

  const best = ranked[0];
  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";

  const update = (id: string, key: keyof Provider, value: number) => {
    setProviders((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [key]: value } : p))
    );
  };

  return (
    <CalculatorShell
      title="Invoice & provider fees"
      description="Defaults are illustrative — edit percentage, fixed fee and FX spread to match your corridor."
      inputs={
        <>
          <NumberInput
            id="amount"
            label="Invoice amount"
            value={amount}
            onChange={setAmount}
            prefix={symbol}
            step={50}
          />
          {providers.map((p) => (
            <div
              key={p.id}
              className="space-y-2 border-t border-[var(--border)] pt-3"
            >
              <p className="text-sm font-semibold text-[var(--ink)]">{p.name}</p>
              <div className="grid gap-2 sm:grid-cols-3">
                <NumberInput
                  id={`${p.id}-pct`}
                  label="% fee"
                  value={p.pct}
                  onChange={(v) => update(p.id, "pct", v)}
                  suffix="%"
                  step={0.01}
                  min={0}
                />
                <NumberInput
                  id={`${p.id}-fixed`}
                  label="Fixed fee"
                  value={p.fixed}
                  onChange={(v) => update(p.id, "fixed", v)}
                  prefix={symbol}
                  step={0.05}
                  min={0}
                />
                <NumberInput
                  id={`${p.id}-spread`}
                  label="FX spread"
                  value={p.spread}
                  onChange={(v) => update(p.id, "spread", v)}
                  suffix="%"
                  step={0.05}
                  min={0}
                />
              </div>
            </div>
          ))}
        </>
      }
      results={
        <>
          <ResultCard
            label="Best net received"
            value={money(best?.net ?? 0)}
            subtitle={best?.name}
            emphasis
          />
          <div className="space-y-2">
            {ranked.map((row) => (
              <div
                key={row.id}
                className="flex items-baseline justify-between gap-3 border-b border-[var(--border)] pb-2 text-sm"
              >
                <div>
                  <p className="font-medium text-[var(--ink)]">{row.name}</p>
                  <p className="text-xs text-[var(--muted)]">
                    cost {money(row.cost)}
                    {row.vsBest > 0
                      ? ` · ${money(row.vsBest)} worse than best`
                      : " · best"}
                  </p>
                </div>
                <p className="tabular-nums font-semibold text-[var(--ink)]">
                  {money(row.net)}
                </p>
              </div>
            ))}
          </div>
          <FormulaBlock>
            {`netReceived = amount × (1 − pct/100) − fixed − amount × (spread/100)
example (${best?.name ?? "best"}): ${amount} × (1 − ${(best?.pct ?? 0) / 100}) − ${best?.fixed ?? 0} − ${amount} × ${(best?.spread ?? 0) / 100}
= ${formatNumber(best?.net ?? 0, { maximumFractionDigits: 2 })}`}
          </FormulaBlock>
        </>
      }
    />
  );
}
