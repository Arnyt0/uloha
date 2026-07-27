"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/calc/CalculatorShell";
import { FormulaBlock } from "@/components/calc/FormulaBlock";
import { NumberInput } from "@/components/calc/NumberInput";
import { ResultCard } from "@/components/calc/ResultCard";
import { useCurrency } from "@/lib/currency-context";
import { formatNumber } from "@/lib/format";

type Field = "hourly" | "daily" | "weekly" | "monthly" | "annual";

export function DayRateConverter() {
  const { money, currency } = useCurrency();
  const [hoursPerDay, setHoursPerDay] = useState(8);
  const [daysPerWeek, setDaysPerWeek] = useState(5);
  const [weeksPerYear, setWeeksPerYear] = useState(46);
  const [source, setSource] = useState<Field>("daily");
  const [sourceValue, setSourceValue] = useState(500);

  const rates = useMemo(() => {
    const hoursPerWeek = hoursPerDay * daysPerWeek;
    const hoursPerYear = hoursPerWeek * weeksPerYear;
    const daysPerYear = daysPerWeek * weeksPerYear;
    const weeksPerMonth = weeksPerYear / 12;

    let hourly = 0;
    if (source === "hourly") hourly = sourceValue;
    if (source === "daily") hourly = hoursPerDay > 0 ? sourceValue / hoursPerDay : 0;
    if (source === "weekly")
      hourly = hoursPerWeek > 0 ? sourceValue / hoursPerWeek : 0;
    if (source === "monthly")
      hourly =
        hoursPerWeek * weeksPerMonth > 0
          ? sourceValue / (hoursPerWeek * weeksPerMonth)
          : 0;
    if (source === "annual")
      hourly = hoursPerYear > 0 ? sourceValue / hoursPerYear : 0;

    return {
      hourly,
      daily: hourly * hoursPerDay,
      weekly: hourly * hoursPerWeek,
      monthly: hourly * hoursPerWeek * weeksPerMonth,
      annual: hourly * hoursPerYear,
      daysPerYear,
      hoursPerYear,
    };
  }, [hoursPerDay, daysPerWeek, weeksPerYear, source, sourceValue]);

  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";

  const setField = (field: Field, value: number) => {
    setSource(field);
    setSourceValue(value);
  };

  return (
    <CalculatorShell
      title="Rate inputs"
      description="Change any rate field — the others recalculate from your working pattern."
      inputs={
        <>
          <NumberInput
            id="hours-day"
            label="Hours per day"
            value={hoursPerDay}
            onChange={setHoursPerDay}
            min={1}
            max={12}
            step={0.5}
          />
          <NumberInput
            id="days-week"
            label="Days per week"
            value={daysPerWeek}
            onChange={setDaysPerWeek}
            min={1}
            max={7}
            step={0.5}
          />
          <NumberInput
            id="weeks-year"
            label="Weeks worked per year"
            value={weeksPerYear}
            onChange={setWeeksPerYear}
            min={1}
            max={52}
            step={1}
          />
          <NumberInput
            id="hourly"
            label="Hourly rate"
            value={source === "hourly" ? sourceValue : rates.hourly}
            onChange={(v) => setField("hourly", v)}
            prefix={symbol}
            step={1}
          />
          <NumberInput
            id="daily"
            label="Day rate"
            value={source === "daily" ? sourceValue : rates.daily}
            onChange={(v) => setField("daily", v)}
            prefix={symbol}
            step={5}
          />
          <NumberInput
            id="weekly"
            label="Weekly rate"
            value={source === "weekly" ? sourceValue : rates.weekly}
            onChange={(v) => setField("weekly", v)}
            prefix={symbol}
            step={25}
          />
          <NumberInput
            id="monthly"
            label="Monthly rate"
            value={source === "monthly" ? sourceValue : rates.monthly}
            onChange={(v) => setField("monthly", v)}
            prefix={symbol}
            step={50}
          />
          <NumberInput
            id="annual"
            label="Annual rate"
            value={source === "annual" ? sourceValue : rates.annual}
            onChange={(v) => setField("annual", v)}
            prefix={symbol}
            step={500}
          />
        </>
      }
      results={
        <>
          <ResultCard label="Hourly" value={money(rates.hourly)} emphasis />
          <ResultCard label="Daily" value={money(rates.daily)} />
          <ResultCard label="Weekly" value={money(rates.weekly)} />
          <ResultCard label="Monthly" value={money(rates.monthly)} />
          <ResultCard label="Annual" value={money(rates.annual)} />
          <FormulaBlock>
            {`anchor = ${source} ${formatNumber(sourceValue, { maximumFractionDigits: 2 })}
hours/day=${hoursPerDay}, days/week=${daysPerWeek}, weeks/year=${weeksPerYear}
annual = day_rate × ${formatNumber(rates.daysPerYear, { maximumFractionDigits: 0 })} billable days
hourly = day_rate / ${hoursPerDay}`}
          </FormulaBlock>
        </>
      }
    />
  );
}
