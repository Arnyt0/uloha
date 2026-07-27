"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/calc/CalculatorShell";
import { FormulaBlock } from "@/components/calc/FormulaBlock";
import { NumberInput } from "@/components/calc/NumberInput";
import { ResultCard } from "@/components/calc/ResultCard";
import { useCurrency } from "@/lib/currency-context";
import { formatNumber } from "@/lib/format";

export function HourlyRateCalculator() {
  const { money, currency } = useCurrency();
  const [targetNet, setTargetNet] = useState(60000);
  const [expenses, setExpenses] = useState(8000);
  const [taxRate, setTaxRate] = useState(30);
  const [weeksOff, setWeeksOff] = useState(6);
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [utilisation, setUtilisation] = useState(70);
  const [hoursPerDay, setHoursPerDay] = useState(8);

  const result = useMemo(() => {
    const billableHours =
      (52 - weeksOff) * hoursPerWeek * (utilisation / 100);
    const requiredGross = (targetNet + expenses) / (1 - taxRate / 100);
    const hourlyRate = billableHours > 0 ? requiredGross / billableHours : 0;
    const dayRate = hourlyRate * hoursPerDay;
    const monthlyGross = requiredGross / 12;
    return { billableHours, requiredGross, hourlyRate, dayRate, monthlyGross };
  }, [
    targetNet,
    expenses,
    taxRate,
    weeksOff,
    hoursPerWeek,
    utilisation,
    hoursPerDay,
  ]);

  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";

  return (
    <CalculatorShell
      title="Inputs"
      description="Results update as you type. Utilisation is the share of worked hours you can actually invoice."
      inputs={
        <>
          <NumberInput
            id="target-net"
            label="Target take-home income (annual)"
            value={targetNet}
            onChange={setTargetNet}
            prefix={symbol}
            step={500}
          />
          <NumberInput
            id="expenses"
            label="Annual business expenses"
            value={expenses}
            onChange={setExpenses}
            prefix={symbol}
            step={100}
          />
          <NumberInput
            id="tax-rate"
            label="Effective tax rate"
            value={taxRate}
            onChange={setTaxRate}
            suffix="%"
            min={0}
            max={70}
            step={0.5}
          />
          <NumberInput
            id="weeks-off"
            label="Weeks off per year"
            value={weeksOff}
            onChange={setWeeksOff}
            min={0}
            max={20}
            step={1}
          />
          <NumberInput
            id="hours-week"
            label="Hours per week"
            value={hoursPerWeek}
            onChange={setHoursPerWeek}
            min={1}
            max={80}
            step={1}
          />
          <NumberInput
            id="utilisation"
            label="Utilisation"
            value={utilisation}
            onChange={setUtilisation}
            suffix="%"
            min={1}
            max={100}
            step={1}
          />
          <NumberInput
            id="hours-day"
            label="Hours per day (for day rate)"
            value={hoursPerDay}
            onChange={setHoursPerDay}
            min={1}
            max={12}
            step={0.5}
          />
        </>
      }
      results={
        <>
          <ResultCard
            label="Required hourly rate"
            value={money(result.hourlyRate)}
            subtitle="before tax on billable hours"
            emphasis
          />
          <ResultCard
            label="Implied day rate"
            value={money(result.dayRate)}
            subtitle={`${hoursPerDay} hours/day`}
          />
          <ResultCard
            label="Monthly gross needed"
            value={money(result.monthlyGross)}
          />
          <ResultCard
            label="Billable hours / year"
            value={formatNumber(result.billableHours, {
              maximumFractionDigits: 0,
            })}
          />
          <FormulaBlock>
            {`billableHours = (52 - ${weeksOff}) × ${hoursPerWeek} × ${utilisation / 100} = ${formatNumber(result.billableHours, { maximumFractionDigits: 1 })}
requiredGross = (${targetNet} + ${expenses}) / (1 - ${taxRate / 100}) = ${formatNumber(result.requiredGross, { maximumFractionDigits: 0 })}
hourlyRate = ${formatNumber(result.requiredGross, { maximumFractionDigits: 0 })} / ${formatNumber(result.billableHours, { maximumFractionDigits: 1 })} = ${formatNumber(result.hourlyRate, { maximumFractionDigits: 2 })}`}
          </FormulaBlock>
        </>
      }
    />
  );
}
