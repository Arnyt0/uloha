export type ToolSlug =
  | "freelance-hourly-rate"
  | "day-rate-converter"
  | "contract-vs-permanent"
  | "utilisation-rate"
  | "time-off-cost"
  | "late-payment-interest"
  | "payment-fees"
  | "project-profitability"
  | "freelance-runway";

export type ToolMeta = {
  slug: ToolSlug;
  name: string;
  shortName: string;
  description: string;
  href: string;
};

export const TOOLS: ToolMeta[] = [
  {
    slug: "freelance-hourly-rate",
    name: "Freelance hourly rate calculator",
    shortName: "Hourly rate",
    description:
      "Work backwards from take-home income, expenses, tax and utilisation to a billable hourly rate.",
    href: "/tools/freelance-hourly-rate",
  },
  {
    slug: "day-rate-converter",
    name: "Day rate converter",
    shortName: "Day rate converter",
    description:
      "Convert freely between hourly, daily, weekly, monthly and annual contractor rates.",
    href: "/tools/day-rate-converter",
  },
  {
    slug: "contract-vs-permanent",
    name: "Contract vs permanent comparison",
    shortName: "Contract vs perm",
    description:
      "Normalise salary benefits and contractor overheads into an annual net-equivalent comparison.",
    href: "/tools/contract-vs-permanent",
  },
  {
    slug: "utilisation-rate",
    name: "Utilisation rate calculator",
    shortName: "Utilisation",
    description:
      "Measure billable vs worked hours and see how ±5–10% utilisation swings annual revenue.",
    href: "/tools/utilisation-rate",
  },
  {
    slug: "time-off-cost",
    name: "Time-off cost calculator",
    shortName: "Time-off cost",
    description:
      "Price a holiday or unpaid break including lost billable days and fixed overheads that keep running.",
    href: "/tools/time-off-cost",
  },
  {
    slug: "late-payment-interest",
    name: "Late payment interest calculator (EU)",
    shortName: "Late payment interest",
    description:
      "Estimate statutory interest and €40 recovery costs under EU Directive 2011/7/EU.",
    href: "/tools/late-payment-interest",
  },
  {
    slug: "payment-fees",
    name: "Payment fee & FX comparison",
    shortName: "Payment fees",
    description:
      "Compare PayPal, Wise, Payoneer and bank wire fees so you know what actually lands in your account.",
    href: "/tools/payment-fees",
  },
  {
    slug: "project-profitability",
    name: "Project profitability calculator",
    shortName: "Project margin",
    description:
      "Check project margin, cost rate impact and the break-even hours before scope creep eats profit.",
    href: "/tools/project-profitability",
  },
  {
    slug: "freelance-runway",
    name: "Freelance runway calculator",
    shortName: "Runway",
    description:
      "Model how long savings last between contracts after personal costs, business costs and gap income.",
    href: "/tools/freelance-runway",
  },
];

export function getTool(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function relatedTools(slug: ToolSlug, count = 3): ToolMeta[] {
  const idx = TOOLS.findIndex((t) => t.slug === slug);
  if (idx === -1) return TOOLS.slice(0, count);
  const related: ToolMeta[] = [];
  for (let i = 1; related.length < count; i++) {
    related.push(TOOLS[(idx + i) % TOOLS.length]);
  }
  return related;
}

export const SITE_NAME = "RateSorted";
export const SITE_TAGLINE =
  "Freelance & contractor money tools with the working shown";
