"use client";

import { differenceInCalendarDays, format, parseISO } from "date-fns";
import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/calc/CalculatorShell";
import { FormulaBlock } from "@/components/calc/FormulaBlock";
import { NumberInput } from "@/components/calc/NumberInput";
import { ResultCard } from "@/components/calc/ResultCard";
import { useCurrency } from "@/lib/currency-context";
import { formatNumber } from "@/lib/format";

function todayISO() {
  return format(new Date(), "yyyy-MM-dd");
}

export function LatePaymentInterestCalculator() {
  const { money } = useCurrency();
  const [amount, setAmount] = useState(5000);
  const [dueDate, setDueDate] = useState("2026-01-15");
  const [today, setToday] = useState(todayISO());
  const [ecbRate, setEcbRate] = useState(2.15);

  const result = useMemo(() => {
    const due = parseISO(dueDate);
    const now = parseISO(today);
    const daysLate = Math.max(0, differenceInCalendarDays(now, due));
    const statutoryRate = ecbRate + 8;
    const interest =
      amount * (statutoryRate / 100 / 365) * daysLate;
    const recovery = 40;
    const total = amount + interest + (daysLate > 0 ? recovery : 0);
    const daily = amount * (statutoryRate / 100 / 365);
    return { daysLate, statutoryRate, interest, recovery, total, daily };
  }, [amount, dueDate, today, ecbRate]);

  return (
    <CalculatorShell
      title="Invoice & dates"
      description="EU Directive 2011/7/EU: statutory interest = ECB reference + 8 percentage points, plus €40 recovery compensation per overdue invoice."
      inputs={
        <>
          <NumberInput
            id="amount"
            label="Invoice amount"
            value={amount}
            onChange={setAmount}
            prefix="€"
            step={50}
          />
          <label className="block" htmlFor="due-date">
            <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
              Due date
            </span>
            <input
              id="due-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-base text-[var(--ink)]"
            />
          </label>
          <label className="block" htmlFor="today">
            <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
              Today&apos;s date
            </span>
            <input
              id="today"
              type="date"
              value={today}
              onChange={(e) => setToday(e.target.value)}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-base text-[var(--ink)]"
            />
          </label>
          <NumberInput
            id="ecb"
            label="ECB reference rate"
            value={ecbRate}
            onChange={setEcbRate}
            suffix="%"
            min={0}
            step={0.05}
            hint="check ECB site"
          />
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            The ECB reference rate is user-entered. Confirm the current rate on
            the European Central Bank website before relying on this estimate.
            Recovery compensation is modelled at a fixed €40 per invoice.
          </p>
        </>
      }
      results={
        <>
          <ResultCard
            label="Total claimable"
            value={money(result.total)}
            subtitle={
              result.daysLate > 0
                ? `principal + interest + €40`
                : "not yet overdue"
            }
            emphasis
          />
          <ResultCard
            label="Days late"
            value={formatNumber(result.daysLate, { maximumFractionDigits: 0 })}
          />
          <ResultCard
            label="Statutory interest rate"
            value={`${formatNumber(result.statutoryRate, { maximumFractionDigits: 2 })}%`}
            subtitle={`ECB ${ecbRate}% + 8 pp`}
          />
          <ResultCard label="Interest accrued" value={money(result.interest)} />
          <ResultCard label="Daily interest accrual" value={money(result.daily, 4)} />
          <FormulaBlock>
            {`statutoryRate = ${ecbRate} + 8 = ${formatNumber(result.statutoryRate, { maximumFractionDigits: 2 })}%
daysLate = ${result.daysLate}
interest = ${amount} × (${formatNumber(result.statutoryRate, { maximumFractionDigits: 2 })} / 100 / 365) × ${result.daysLate}
         = ${formatNumber(result.interest, { maximumFractionDigits: 2 })}
total = amount + interest + ${result.daysLate > 0 ? 40 : 0} = ${formatNumber(result.total, { maximumFractionDigits: 2 })}`}
          </FormulaBlock>
        </>
      }
    />
  );
}
