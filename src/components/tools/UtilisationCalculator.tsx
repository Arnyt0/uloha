"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/calc/CalculatorShell";
import { FormulaBlock } from "@/components/calc/FormulaBlock";
import { NumberInput } from "@/components/calc/NumberInput";
import { ResultCard } from "@/components/calc/ResultCard";
import { useCurrency } from "@/lib/currency-context";
import { formatNumber, formatPercent } from "@/lib/format";

export function UtilisationCalculator() {
  const { money, currency } = useCurrency();
  const [hoursWorked, setHoursWorked] = useState(40);
  const [hoursBilled, setHoursBilled] = useState(28);
  const [hourlyRate, setHourlyRate] = useState(85);
  const [weeksPerYear, setWeeksPerYear] = useState(46);

  const result = useMemo(() => {
    const utilisation =
      hoursWorked > 0 ? (hoursBilled / hoursWorked) * 100 : 0;
    const deltas = [-10, -5, 0, 5, 10];
    const table = deltas.map((d) => {
      const util = Math.max(0, Math.min(100, utilisation + d));
      const billed = hoursWorked * (util / 100);
      const annual = billed * hourlyRate * weeksPerYear;
      return { d, util, annual };
    });
    const currentAnnual = hoursBilled * hourlyRate * weeksPerYear;
    return { utilisation, table, currentAnnual };
  }, [hoursWorked, hoursBilled, hourlyRate, weeksPerYear]);

  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";

  return (
    <CalculatorShell
      title="Utilisation inputs"
      description="Utilisation is billed hours ÷ worked hours. The table shows revenue impact of small swings."
      inputs={
        <>
          <NumberInput id="worked" label="Hours worked / week" value={hoursWorked} onChange={setHoursWorked} min={1} step={0.5} />
          <NumberInput id="billed" label="Hours billed / week" value={hoursBilled} onChange={setHoursBilled} min={0} step={0.5} />
          <NumberInput id="rate" label="Hourly rate" value={hourlyRate} onChange={setHourlyRate} prefix={symbol} step={1} />
          <NumberInput id="weeks" label="Weeks per year" value={weeksPerYear} onChange={setWeeksPerYear} min={1} max={52} step={1} />
        </>
      }
      results={
        <>
          <ResultCard
            label="Utilisation rate"
            value={formatPercent(result.utilisation)}
            emphasis
          />
          <ResultCard
            label="Current annual revenue"
            value={money(result.currentAnnual, 0)}
          />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-xs uppercase tracking-[0.1em] text-[var(--muted)]">
                  <th className="py-2 font-medium">Δ util</th>
                  <th className="py-2 font-medium">Util %</th>
                  <th className="py-2 font-medium">Annual</th>
                </tr>
              </thead>
              <tbody>
                {result.table.map((row) => (
                  <tr
                    key={row.d}
                    className={`border-b border-[var(--border)] ${row.d === 0 ? "font-semibold text-[var(--ink)]" : "text-[var(--ink-soft)]"}`}
                  >
                    <td className="py-2">{row.d > 0 ? `+${row.d}` : row.d} pp</td>
                    <td className="py-2">
                      {formatNumber(row.util, { maximumFractionDigits: 1 })}%
                    </td>
                    <td className="py-2 tabular-nums">{money(row.annual, 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <FormulaBlock>
            {`utilisation = ${hoursBilled} / ${hoursWorked} × 100 = ${formatNumber(result.utilisation, { maximumFractionDigits: 1 })}%
annualRevenue = billedHours/week × rate × weeks
at current: ${hoursBilled} × ${hourlyRate} × ${weeksPerYear} = ${formatNumber(result.currentAnnual, { maximumFractionDigits: 0 })}`}
          </FormulaBlock>
        </>
      }
    />
  );
}
