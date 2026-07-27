"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/calc/CalculatorShell";
import { FormulaBlock } from "@/components/calc/FormulaBlock";
import { NumberInput } from "@/components/calc/NumberInput";
import { ResultCard } from "@/components/calc/ResultCard";
import { useCurrency } from "@/lib/currency-context";
import { formatNumber, formatPercent } from "@/lib/format";

export function ProjectProfitabilityCalculator() {
  const { money, currency } = useCurrency();
  const [fee, setFee] = useState(12000);
  const [hours, setHours] = useState(80);
  const [costRate, setCostRate] = useState(55);
  const [directCosts, setDirectCosts] = useState(600);

  const result = useMemo(() => {
    const cost = hours * costRate + directCosts;
    const profit = fee - cost;
    const margin = fee > 0 ? (profit / fee) * 100 : 0;
    const breakEvenHours =
      costRate > 0 ? (fee - directCosts) / costRate : 0;
    return { cost, profit, margin, breakEvenHours };
  }, [fee, hours, costRate, directCosts]);

  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";
  const warn = result.margin < 20;

  return (
    <CalculatorShell
      title="Project inputs"
      description="Margin under 20% is flagged — a common floor before scope creep wipes the rest."
      inputs={
        <>
          <NumberInput id="fee" label="Project fee" value={fee} onChange={setFee} prefix={symbol} step={100} />
          <NumberInput id="hours" label="Estimated hours" value={hours} onChange={setHours} min={0} step={1} />
          <NumberInput id="cost-rate" label="Your cost rate / hour" value={costRate} onChange={setCostRate} prefix={symbol} step={1} hint="what an hour must cover" />
          <NumberInput id="direct" label="Direct costs" value={directCosts} onChange={setDirectCosts} prefix={symbol} step={25} />
        </>
      }
      results={
        <>
          <ResultCard
            label="Project margin"
            value={formatPercent(result.margin)}
            subtitle={warn ? "Below 20% — thin / risky" : "At or above 20% floor"}
            emphasis
            warn={warn}
          />
          <ResultCard label="Profit" value={money(result.profit)} warn={result.profit < 0} />
          <ResultCard label="Total cost" value={money(result.cost)} />
          <ResultCard
            label="Break-even hours"
            value={formatNumber(result.breakEvenHours, { maximumFractionDigits: 1 })}
            subtitle="hours before profit hits zero"
          />
          <FormulaBlock>
            {`margin = (fee − (hours × costRate) − directCosts) / fee × 100
margin = (${fee} − (${hours} × ${costRate}) − ${directCosts}) / ${fee} × 100
       = ${formatNumber(result.margin, { maximumFractionDigits: 1 })}%
breakEvenHours = (${fee} − ${directCosts}) / ${costRate} = ${formatNumber(result.breakEvenHours, { maximumFractionDigits: 2 })}`}
          </FormulaBlock>
        </>
      }
    />
  );
}
