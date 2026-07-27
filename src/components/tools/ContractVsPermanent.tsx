"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/calc/CalculatorShell";
import { FormulaBlock } from "@/components/calc/FormulaBlock";
import { NumberInput } from "@/components/calc/NumberInput";
import { ResultCard } from "@/components/calc/ResultCard";
import { useCurrency } from "@/lib/currency-context";
import { formatNumber } from "@/lib/format";

export function ContractVsPermanent() {
  const { money, currency } = useCurrency();
  const [salary, setSalary] = useState(75000);
  const [employerPension, setEmployerPension] = useState(5);
  const [holidayDays, setHolidayDays] = useState(25);
  const [bonus, setBonus] = useState(5000);
  const [benefits, setBenefits] = useState(3000);
  const [dayRate, setDayRate] = useState(550);
  const [billableDays, setBillableDays] = useState(210);
  const [accountant, setAccountant] = useState(1500);
  const [insurance, setInsurance] = useState(800);
  const [equipment, setEquipment] = useState(1200);
  const [unpaidHoliday, setUnpaidHoliday] = useState(25);

  const result = useMemo(() => {
    const workingDays = 260;
    const holidayValue = (salary / workingDays) * holidayDays;
    const pensionValue = salary * (employerPension / 100);
    const permTotal =
      salary + pensionValue + holidayValue + bonus + benefits;

    const contractGross = dayRate * billableDays;
    const unpaidCost = dayRate * unpaidHoliday;
    const contractNetEquiv =
      contractGross - accountant - insurance - equipment;
    const gap = contractNetEquiv - permTotal;
    const breakEvenDayRate =
      billableDays > 0
        ? (permTotal + accountant + insurance + equipment) / billableDays
        : 0;

    return {
      holidayValue,
      pensionValue,
      permTotal,
      contractGross,
      unpaidCost,
      contractNetEquiv,
      gap,
      breakEvenDayRate,
    };
  }, [
    salary,
    employerPension,
    holidayDays,
    bonus,
    benefits,
    dayRate,
    billableDays,
    accountant,
    insurance,
    equipment,
    unpaidHoliday,
  ]);

  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";

  return (
    <CalculatorShell
      title="Compare both sides"
      description="Permanent value includes non-cash benefits. Contract side subtracts typical overheads."
      inputs={
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Permanent
          </p>
          <NumberInput id="salary" label="Gross salary" value={salary} onChange={setSalary} prefix={symbol} step={1000} />
          <NumberInput id="pension" label="Employer pension" value={employerPension} onChange={setEmployerPension} suffix="%" step={0.5} />
          <NumberInput id="holiday" label="Paid holiday days" value={holidayDays} onChange={setHolidayDays} step={1} />
          <NumberInput id="bonus" label="Bonus" value={bonus} onChange={setBonus} prefix={symbol} step={250} />
          <NumberInput id="benefits" label="Other benefits value" value={benefits} onChange={setBenefits} prefix={symbol} step={100} />
          <p className="pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Contract
          </p>
          <NumberInput id="day-rate" label="Day rate" value={dayRate} onChange={setDayRate} prefix={symbol} step={10} />
          <NumberInput id="billable-days" label="Billable days / year" value={billableDays} onChange={setBillableDays} step={1} />
          <NumberInput id="accountant" label="Accountant fees" value={accountant} onChange={setAccountant} prefix={symbol} step={50} />
          <NumberInput id="insurance" label="Insurance" value={insurance} onChange={setInsurance} prefix={symbol} step={50} />
          <NumberInput id="equipment" label="Equipment budget" value={equipment} onChange={setEquipment} prefix={symbol} step={50} />
          <NumberInput id="unpaid" label="Unpaid holiday days" value={unpaidHoliday} onChange={setUnpaidHoliday} step={1} hint="shown as opportunity cost" />
        </>
      }
      results={
        <>
          <ResultCard label="Permanent annual equivalent" value={money(result.permTotal)} emphasis />
          <ResultCard label="Contract annual equivalent" value={money(result.contractNetEquiv)} />
          <ResultCard
            label="Gap (contract − permanent)"
            value={money(result.gap)}
            subtitle={result.gap >= 0 ? "Contract ahead" : "Permanent ahead"}
            warn={result.gap < 0}
          />
          <ResultCard
            label="Break-even day rate"
            value={money(result.breakEvenDayRate)}
            subtitle="to match permanent package"
          />
          <FormulaBlock>
            {`perm = salary + pension(${formatNumber(result.pensionValue, { maximumFractionDigits: 0 })}) + holiday(${formatNumber(result.holidayValue, { maximumFractionDigits: 0 })}) + bonus + benefits
contract = (${dayRate} × ${billableDays}) − accountant − insurance − equipment
breakEvenDayRate = (perm + overheads) / ${billableDays} = ${formatNumber(result.breakEvenDayRate, { maximumFractionDigits: 2 })}
unpaid holiday opportunity cost ≈ ${formatNumber(result.unpaidCost, { maximumFractionDigits: 0 })}`}
          </FormulaBlock>
        </>
      }
    />
  );
}
