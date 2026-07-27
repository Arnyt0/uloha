import type { ReactNode } from "react";
import type { ToolSlug } from "@/lib/tools";
import { HourlyRateCalculator } from "@/components/tools/HourlyRateCalculator";
import { DayRateConverter } from "@/components/tools/DayRateConverter";
import { ContractVsPermanent } from "@/components/tools/ContractVsPermanent";
import { UtilisationCalculator } from "@/components/tools/UtilisationCalculator";
import { TimeOffCostCalculator } from "@/components/tools/TimeOffCostCalculator";
import { LatePaymentInterestCalculator } from "@/components/tools/LatePaymentInterestCalculator";
import { PaymentFeesCalculator } from "@/components/tools/PaymentFeesCalculator";
import { ProjectProfitabilityCalculator } from "@/components/tools/ProjectProfitabilityCalculator";
import { RunwayCalculator } from "@/components/tools/RunwayCalculator";

export const TOOL_COMPONENTS: Record<ToolSlug, () => ReactNode> = {
  "freelance-hourly-rate": HourlyRateCalculator,
  "day-rate-converter": DayRateConverter,
  "contract-vs-permanent": ContractVsPermanent,
  "utilisation-rate": UtilisationCalculator,
  "time-off-cost": TimeOffCostCalculator,
  "late-payment-interest": LatePaymentInterestCalculator,
  "payment-fees": PaymentFeesCalculator,
  "project-profitability": ProjectProfitabilityCalculator,
  "freelance-runway": RunwayCalculator,
};
