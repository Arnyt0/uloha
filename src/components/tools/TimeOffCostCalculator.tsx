"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/calc/CalculatorShell";
import { FormulaBlock } from "@/components/calc/FormulaBlock";
import { NumberInput } from "@/components/calc/NumberInput";
import { ResultCard } from "@/components/calc/ResultCard";
import { useCurrency } from "@/lib/currency-context";
import { formatNumber } from "@/lib/format";

export function TimeOffCostCalculator() {
  const { money, currency } = useCurrency();
  const [dayRate, setDayRate] = useState(500);
  const [daysOff, setDaysOff] = useState(10);
  const [monthlyOverheads, setMonthlyOverheads] = useState(1200);

  const result = useMemo(() => {
    const lostBilling = dayRate * daysOff;
    const overheadPortion = (monthlyOverheads / 21.7) * daysOff;
    const totalCost = lostBilling + overheadPortion;
    const extraDays = dayRate > 0 ? totalCost / dayRate : 0;
    return { lostBilling, overheadPortion, totalCost, extraDays };
  }, [dayRate, daysOff, monthlyOverheads]);

  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";

  return (
    <CalculatorShell
      title="Time-off inputs"
      description="Includes lost day-rate revenue plus a pro-rata slice of fixed monthly overheads."
      inputs={
        <>
          <NumberInput id="day-rate" label="Day rate" value={dayRate} onChange={setDayRate} prefix={symbol} step={10} />
          <NumberInput id="days-off" label="Days off" value={daysOff} onChange={setDaysOff} min={0} step={1} />
          <NumberInput
            id="overheads"
            label="Monthly fixed overheads"
            value={monthlyOverheads}
            onChange={setMonthlyOverheads}
            prefix={symbol}
            step={50}
            hint="rent, software, insurance…"
          />
        </>
      }
      results={
        <>
          <ResultCard label="Total cost of time off" value={money(result.totalCost)} emphasis />
          <ResultCard label="Lost billable revenue" value={money(result.lostBilling)} />
          <ResultCard label="Overheads still accruing" value={money(result.overheadPortion)} />
          <ResultCard
            label="Extra days to bill to absorb this"
            value={formatNumber(result.extraDays, { maximumFractionDigits: 1 })}
            subtitle="at your current day rate"
          />
          <FormulaBlock>
            {`cost = (dayRate × daysOff) + (overheads / 21.7 × daysOff)
cost = (${dayRate} × ${daysOff}) + (${monthlyOverheads} / 21.7 × ${daysOff})
     = ${formatNumber(result.lostBilling, { maximumFractionDigits: 0 })} + ${formatNumber(result.overheadPortion, { maximumFractionDigits: 0 })}
     = ${formatNumber(result.totalCost, { maximumFractionDigits: 0 })}
extraDays = totalCost / dayRate = ${formatNumber(result.extraDays, { maximumFractionDigits: 2 })}`}
          </FormulaBlock>
        </>
      }
    />
  );
}
