import type { FaqItem } from "@/components/calc/Faq";
import type { ToolSlug } from "@/lib/tools";

export type ToolPageContent = {
  howItWorks: string[];
  workedExample: string[];
  limitations: string[];
  faqs: FaqItem[];
};

export const TOOL_CONTENT: Record<ToolSlug, ToolPageContent> = {
  "freelance-hourly-rate": {
    howItWorks: [
      "This calculator works backwards from the income you want to keep. First it adds annual business expenses to your target take-home figure, then grosses that sum up by dividing by (1 − tax rate) so the rate covers tax as well as net income.",
      "Billable hours are not the same as hours in the year. The tool multiplies remaining working weeks by hours per week and by utilisation. A 70% utilisation assumption means only seven in ten worked hours are invoiced — the rest goes to sales, admin, learning and unpaid conversations.",
      "The hourly rate is required gross ÷ billable hours. Multiplying by hours per day gives an implied day rate, and dividing gross by 12 shows the monthly billing target. Change any input and the result panel recalculates immediately with the substituted formula underneath.",
    ],
    workedExample: [
      "Suppose you want €60,000 take-home, spend €8,000 on business costs, face a 30% effective tax rate, take 6 weeks off, work 40 hours/week at 70% utilisation, and bill in 8-hour days.",
      "Billable hours = (52 − 6) × 40 × 0.70 = 1,288. Required gross = (60,000 + 8,000) / 0.70 ≈ €97,143. Hourly rate ≈ €97,143 / 1,288 ≈ €75.42. Implied day rate ≈ €603.",
      "If utilisation falls to 60%, billable hours drop to 1,104 and the required hourly rate rises to about €88 — the same lifestyle now needs a higher sticker price.",
    ],
    limitations: [
      "Effective tax rate is a simplification. Real systems have allowances, national insurance / social contributions, VAT, and timing differences between invoices and tax payments.",
      "Utilisation is an average. Peak months and dry months rarely average out evenly, and unpaid discovery calls can silently drag the true rate down.",
      "The calculator does not model pension contributions, emergency buffers, or irregular large expenses. Add those into expenses or raise the target net if you need them covered.",
    ],
    faqs: [
      {
        question: "Should I use pre-tax or take-home income as the target?",
        answer:
          "Use the take-home amount you want after tax, then enter your expected effective tax rate. The tool grosses up for you so the hourly rate covers both.",
      },
      {
        question: "What utilisation should freelancers assume?",
        answer:
          "Many sustainable freelancers land between 60% and 75%. New freelancers often overestimate; start lower and revise after a quarter of real timesheets.",
      },
      {
        question: "Does this include VAT?",
        answer:
          "No. Enter amounts exclusive of VAT unless you personally keep VAT (unusual). Add VAT on top when you invoice clients where required.",
      },
      {
        question: "Why divide by (1 − tax rate)?",
        answer:
          "If tax takes 30% of gross, you keep 70%. To keep €70 you must earn €100. Dividing by 0.7 is the gross-up step.",
      },
      {
        question: "How do I choose weeks off?",
        answer:
          "Include public holidays you will not bill, vacations, and a buffer for illness. Understating time off is a common way to underprice.",
      },
      {
        question: "Is the day rate just hourly × 8?",
        answer:
          "Only if you truly bill full days. Many contractors use a day rate with an assumed 7–8 hour day even when some days run longer.",
      },
    ],
  },
  "day-rate-converter": {
    howItWorks: [
      "The converter treats one field as the anchor and derives every other rate from your working pattern: hours per day, days per week, and weeks worked per year.",
      "Internally it normalises to an hourly rate, then multiplies back out to daily, weekly, monthly and annual figures. Monthly uses weeks-per-year ÷ 12 so it stays consistent with your annual capacity rather than a fixed 4.33-week fiction.",
      "Edit any rate box to re-anchor the calculation. The formula block shows which field drove the latest update.",
    ],
    workedExample: [
      "A €500 day rate at 8 hours/day, 5 days/week, 46 weeks/year implies €62.50 hourly, €2,500 weekly, about €9,583 monthly, and €115,000 annual.",
      "If you instead type €90,000 annual with the same pattern, the tool sets hourly ≈ €48.91 and day rate ≈ €391 — useful when a client asks for a day rate but you think in annual targets.",
    ],
    limitations: [
      "It assumes steady capacity. Real diaries have ramp-up weeks, partial months and unpaid gaps.",
      "Currency conversion and tax are not included — the selector only changes symbols.",
      "Some markets quote day rates with different hour assumptions; always confirm hours/day with the client.",
    ],
    faqs: [
      {
        question: "Why doesn’t monthly equal annual ÷ 12 from a weekly rate?",
        answer:
          "It does from the annual figure. Weekly × 52 would overstate if you only work 46 weeks; this tool uses your weeks-worked input for consistency.",
      },
      {
        question: "Should I convert using 220 or 230 billable days?",
        answer:
          "Pick weeks and days that match how you actually sell time. The converter exposes the assumptions instead of hiding a magic day count.",
      },
      {
        question: "Can I mix currencies?",
        answer:
          "No — pick one currency in the header. Convert FX separately if the client pays in another currency.",
      },
      {
        question: "Is hourly × 8 always a fair day rate?",
        answer:
          "Only if an 8-hour day is what you sell. Some contractors price a day as availability, not eight tracked hours.",
      },
      {
        question: "Does this include employer costs on the client side?",
        answer:
          "No. Client-side burden rates are separate from what you invoice.",
      },
    ],
  },
  "contract-vs-permanent": {
    howItWorks: [
      "The permanent column builds an annual equivalent: salary, employer pension contribution, a cash value for paid holiday, bonus and other benefits.",
      "The contract column starts from day rate × billable days, then subtracts accountant fees, insurance and equipment. Unpaid holiday is shown as opportunity cost so you see what those days would have billed.",
      "The gap is contract equivalent minus permanent equivalent. Break-even day rate is the rate that makes contract match permanent after overheads.",
    ],
    workedExample: [
      "Permanent: €75k salary, 5% pension, 25 holiday days, €5k bonus, €3k benefits. Holiday value ≈ €75k/260 × 25 ≈ €7,212. Permanent total ≈ €75k + €3,750 + €7,212 + €5k + €3k ≈ €93,962.",
      "Contract: €550/day × 210 days = €115,500, minus €1,500 + €800 + €1,200 overheads ≈ €111,999 equivalent. Gap ≈ €18k in favour of contracting at those inputs — before tax differences.",
    ],
    limitations: [
      "Tax treatment of employees vs contractors varies by country and can reverse the headline gap.",
      "Job security, training budgets and paid sick leave are only partly captured via the benefits field.",
      "IR35 / employment-status risk is not modelled.",
    ],
    faqs: [
      {
        question: "Why value paid holiday in cash?",
        answer:
          "Employees get paid while not producing. Contractors usually do not. Converting holiday to money keeps the comparison honest.",
      },
      {
        question: "What billable days should I assume?",
        answer:
          "Many contractors land near 190–220 after holidays, training and gaps. Optimistic 230+ day plans often disappoint.",
      },
      {
        question: "Are sick days included?",
        answer:
          "Add an estimate to benefits on the permanent side, or reduce contract billable days.",
      },
      {
        question: "Does break-even day rate include tax?",
        answer:
          "Not explicitly. For a post-tax comparison, adjust salary/day rate inputs to net figures or apply your own tax layer.",
      },
      {
        question: "Should pension be employee or employer %?",
        answer:
          "Use the employer contribution you would lose by leaving — that is the benefit the contract must replace.",
      },
    ],
  },
  "utilisation-rate": {
    howItWorks: [
      "Utilisation = hours billed ÷ hours worked × 100. It answers how much of your effort turns into invoices.",
      "Annual revenue is billed hours × rate × weeks. The comparison table shifts utilisation by ±5 and ±10 percentage points so you can see the cash impact of slightly better or worse weeks.",
    ],
    workedExample: [
      "Work 40 hours, bill 28, rate €85, 46 weeks. Utilisation = 70%. Annual ≈ 28 × 85 × 46 = €109,480.",
      "At 75% utilisation (30 billed hours) annual becomes €117,300 — about €7.8k more without raising the rate.",
    ],
    limitations: [
      "Weekly averages hide feast/famine cycles.",
      "Non-billable work can still be strategically valuable; maximising utilisation at all costs can starve sales pipeline.",
      "Rate discounts for favoured clients are not modelled separately.",
    ],
    faqs: [
      {
        question: "Is 100% utilisation realistic?",
        answer:
          "Almost never for solo freelancers. Admin, proposals and recovery time exist. Chasing 100% usually means underpricing non-billable work.",
      },
      {
        question: "Should I count marketing hours as worked?",
        answer:
          "Yes if you want a true utilisation picture. Exclude them only if you are measuring delivery-team utilisation inside a studio.",
      },
      {
        question: "How is this different from efficiency?",
        answer:
          "Utilisation is about billable share. Efficiency is about output quality/speed inside those hours.",
      },
      {
        question: "What if I sell days not hours?",
        answer:
          "Convert days to hours using your standard day length, or express both worked and billed in days with rate-per-day.",
      },
      {
        question: "Why show ±10 percentage points?",
        answer:
          "Small utilisation swings often move annual revenue more than a modest rate increase — the table makes that visible.",
      },
    ],
  },
  "time-off-cost": {
    howItWorks: [
      "Time off costs freelancers twice: you stop billing, and fixed overheads keep running. The calculator adds day rate × days off to a pro-rata slice of monthly overheads using 21.7 average working days per month.",
      "It then divides total cost by day rate to show how many extra billable days you need elsewhere in the year to absorb the break.",
    ],
    workedExample: [
      "Day rate €500, 10 days off, €1,200 monthly overheads. Lost billing = €5,000. Overheads ≈ 1,200/21.7 × 10 ≈ €553. Total ≈ €5,553 — roughly 11.1 extra days to earn back.",
    ],
    limitations: [
      "Assumes you would have billed every day off at full rate.",
      "Does not include travel costs or unpaid on-call expectations during leave.",
      "21.7 is an average; local calendars differ.",
    ],
    faqs: [
      {
        question: "Should I raise rates to fund holidays?",
        answer:
          "Often yes. Bake planned time off into your hourly/day rate so leave is prepaid by the year’s billings.",
      },
      {
        question: "What counts as fixed overheads?",
        answer:
          "Costs that continue while you rest: software, insurance, coworking, accountants on retainer, phone, storage.",
      },
      {
        question: "Are public holidays included?",
        answer:
          "If you do not bill them, include them in days off or in the weeks-off input of the rate calculator.",
      },
      {
        question: "Why 21.7 days?",
        answer:
          "It approximates average working days per month over a year (about 260 / 12).",
      },
      {
        question: "Does this work for unpaid sick leave?",
        answer:
          "Yes — treat sick days like any other unbilled days.",
      },
    ],
  },
  "late-payment-interest": {
    howItWorks: [
      "Under EU Directive 2011/7/EU, late commercial payments can attract statutory interest at the ECB reference rate plus 8 percentage points, plus a fixed recovery compensation (modelled here at €40 per invoice).",
      "Interest accrues daily: amount × (statutory rate / 100 / 365) × days late. Enter the current ECB reference rate yourself — always verify it on the ECB site before sending a formal claim.",
    ],
    workedExample: [
      "€5,000 invoice, 40 days late, ECB rate 2.15%. Statutory rate = 10.15%. Interest ≈ 5,000 × 0.1015 / 365 × 40 ≈ €55.62. Total with €40 recovery ≈ €5,095.62.",
    ],
    limitations: [
      "National implementations and B2B vs B2C rules differ. This is an estimate, not a legal determination.",
      "Some contracts set different interest terms that may apply instead.",
      "Currency is shown via the site selector, but the directive’s recovery amount is modelled in euros.",
    ],
    faqs: [
      {
        question: "Where do I find the ECB reference rate?",
        answer:
          "On the European Central Bank website (main refinancing operations rate / relevant reference used in your member state guidance).",
      },
      {
        question: "Is the €40 automatic?",
        answer:
          "The directive provides for fixed recovery compensation; local practice and invoice wording still matter. Treat €40 as the common baseline.",
      },
      {
        question: "Does this apply outside the EU?",
        answer:
          "No. UK and other jurisdictions have their own late payment rules. Use this tool only for EU-directive estimates.",
      },
      {
        question: "Should I put interest on the original invoice?",
        answer:
          "Usually you claim it after default, via a reminder or separate notice — check local procedure.",
      },
      {
        question: "What if the client disputes the work?",
        answer:
          "Interest tools do not resolve disputes. Clarify acceptance criteria and follow your contract’s dispute path first.",
      },
      {
        question: "Daily accrual — compound or simple?",
        answer:
          "This model uses simple daily accrual on the principal, which is the typical statutory approach.",
      },
    ],
  },
  "payment-fees": {
    howItWorks: [
      "For each provider, net received = amount × (1 − percentage fee) − fixed fee − amount × FX spread. The FX spread approximates the hidden cost when the payout currency differs from the invoice currency.",
      "Providers are ranked by net received. Defaults for PayPal, Wise, Payoneer and bank wire are illustrative — edit them to match your corridor and account tier.",
    ],
    workedExample: [
      "€3,000 invoice. If Wise uses 0.57% + €0.80 + 0.5% spread, net ≈ 3,000×0.9943 − 0.80 − 15 ≈ €2,967. PayPal at 2.9% + €0.35 + 4% spread is far worse on cross-border payouts.",
    ],
    limitations: [
      "Posted fees change often and depend on country pair, payment method and business plan.",
      "Chargebacks, holding periods and conversion timing are not modelled.",
      "Bank wire intermediary fees can appear unpredictably.",
    ],
    faqs: [
      {
        question: "Why is FX spread separate from the fee %?",
        answer:
          "Many providers quote a low transfer fee but earn on the exchange rate. Splitting them keeps the comparison honest.",
      },
      {
        question: "Same-currency payments — set spread to 0?",
        answer:
          "Yes, if there is truly no conversion. Some platforms still apply a margin — check the quote.",
      },
      {
        question: "Should clients pay fees?",
        answer:
          "You can negotiate gross-up clauses. Otherwise bake expected fees into your rate.",
      },
      {
        question: "Is bank wire always cheapest?",
        answer:
          "For large sums sometimes yes; for small invoices fixed SWIFT fees can dominate.",
      },
      {
        question: "Do these defaults include receiving fees only?",
        answer:
          "They are simplified end-to-end costs. Adjust to your real statements.",
      },
    ],
  },
  "project-profitability": {
    howItWorks: [
      "Margin = (fee − hours × cost rate − direct costs) / fee. Cost rate is what an hour must cover (your target labour recovery), not necessarily the client rate.",
      "Break-even hours = (fee − direct costs) / cost rate — the point where profit hits zero. Margins under 20% are highlighted because modest scope creep often erases thin cushions.",
    ],
    workedExample: [
      "Fee €12,000, 80 hours, €55 cost rate, €600 direct costs. Cost = 4,400 + 600 = €5,000. Profit €7,000. Margin ≈ 58%. Break-even hours ≈ 207 — plenty of headroom.",
      "If hours slip to 160, margin falls to about 22%. At ~175 hours you are near a fragile edge.",
    ],
    limitations: [
      "Does not schedule cash timing or revision rounds explicitly — fold them into hours.",
      "Cost rate must be set thoughtfully or margin is meaningless.",
      "Fixed-price vs T&M risk profiles differ; the math is the same but negotiation leverage is not.",
    ],
    faqs: [
      {
        question: "What should cost rate be?",
        answer:
          "Often your minimum viable hourly from the rate calculator, or a loaded internal cost if you hire subcontractors.",
      },
      {
        question: "Why warn below 20%?",
        answer:
          "It is a practical heuristic for solo/fixed-price work where estimates are imperfect. Adjust the mental threshold for your risk tolerance.",
      },
      {
        question: "Are sales taxes included?",
        answer:
          "Use fee exclusive of VAT/sales tax unless you want a consumer-gross view.",
      },
      {
        question: "How do I handle change requests?",
        answer:
          "Re-run with added hours/costs, or use break-even hours as the trigger to issue a change order.",
      },
      {
        question: "Can margin be negative?",
        answer:
          "Yes — that means the project loses money at the stated inputs.",
      },
    ],
  },
  "freelance-runway": {
    howItWorks: [
      "Months of runway = savings ÷ monthly net burn, where burn = personal costs + business costs − expected income during the gap.",
      "The SVG bar chart spends the balance month by month so you can see when cash hits zero. If burn is zero or negative, runway is effectively unlimited under those assumptions.",
    ],
    workedExample: [
      "Savings €18,000, personal €2,200, business €400, expected gap income €500. Burn = €2,100. Runway ≈ 8.6 months.",
    ],
    limitations: [
      "Assumes flat monthly costs and income — real life is lumpy.",
      "Ignores taxes due on past invoices, which can arrive mid-gap.",
      "Does not replace a full cash-flow forecast for larger studios.",
    ],
    faqs: [
      {
        question: "What counts as savings?",
        answer:
          "Cash you can spend without derailing long-term investments you refuse to touch. Be honest about what is truly available.",
      },
      {
        question: "Should tax buffers sit inside savings?",
        answer:
          "If tax money is already owed, exclude it from runway savings or list it as a near-term cost.",
      },
      {
        question: "How much runway is enough?",
        answer:
          "Many freelancers aim for 3–6 months minimum; longer if your sales cycle is slow.",
      },
      {
        question: "What is expected income during a gap?",
        answer:
          "Retainers, royalties, part-time work, or planned low-intensity billings — not hopeful full pipeline.",
      },
      {
        question: "Why does the chart stop early?",
        answer:
          "It stops when the balance is depleted or after a modest horizon so the graphic stays readable.",
      },
    ],
  },
};
