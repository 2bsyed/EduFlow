export type PlanId = "starter" | "growth" | "pro";
export type BillingCycle = "monthly" | "annual";

export interface PlanDefinition {
  id: PlanId;
  monthlyPrice: number;
  studentLimit: number | null;
  teacherLimit: number | null;
  isPopular: boolean;
}

export const PLAN_TIERS: Record<PlanId, PlanDefinition> = {
  starter: {
    id: "starter",
    monthlyPrice: 1500,
    studentLimit: 100,
    teacherLimit: 5,
    isPopular: false,
  },
  growth: {
    id: "growth",
    monthlyPrice: 3500,
    studentLimit: 500,
    teacherLimit: 20,
    isPopular: true,
  },
  pro: {
    id: "pro",
    monthlyPrice: 7500,
    studentLimit: null,
    teacherLimit: null,
    isPopular: false,
  },
};

export interface PlanPriceBreakdown {
  monthlyDisplay: number;
  annualTotal: number;
  savingsPerYear: number;
}

/**
 * Calculates monthly display rate, annual total, and yearly savings.
 * Annual billing charges 10 months for a 12-month term ("2 Months Free").
 */
export function getPlanPrice(
  planId: PlanId,
  billing: BillingCycle
): PlanPriceBreakdown {
  const { monthlyPrice } = PLAN_TIERS[planId];

  if (billing === "annual") {
    const annualTotal = monthlyPrice * 10;
    const monthlyDisplay = Math.round(annualTotal / 12);
    const savingsPerYear = monthlyPrice * 2;
    return { monthlyDisplay, annualTotal, savingsPerYear };
  }

  return {
    monthlyDisplay: monthlyPrice,
    annualTotal: monthlyPrice * 12,
    savingsPerYear: 0,
  };
}

export interface CoachingRoiResult {
  weeklyHoursSaved: number;
  monthlyRecoveredFees: number;
  annualValueCreated: number;
  recommendedPlan: PlanId;
}

/**
 * Estimates weekly admin hours reclaimed and monthly pending-tuition leakage
 * recovered when a coaching center adopts structured fee & attendance workflows.
 */
export function calculateCoachingRoi(
  students: number,
  monthlyTuition: number
): CoachingRoiResult {
  const safeStudents = Math.max(10, Math.min(5000, Math.round(students || 0)));
  const safeTuition = Math.max(0, Math.round(monthlyTuition || 0));

  // Manual registers + fee reconciliation typically cost ~3 mins/student/week
  const weeklyHoursSaved = Math.max(3, Math.round(safeStudents * 0.05));
  // Recovering ~3.5% of missed/late monthly tuition through clear dues tracking
  const monthlyRecoveredFees = Math.round(safeStudents * safeTuition * 0.035);
  const annualValueCreated = monthlyRecoveredFees * 12;

  let recommendedPlan: PlanId = "starter";
  if (safeStudents > 500) {
    recommendedPlan = "pro";
  } else if (safeStudents > 100) {
    recommendedPlan = "growth";
  }

  return {
    weeklyHoursSaved,
    monthlyRecoveredFees,
    annualValueCreated,
    recommendedPlan,
  };
}

/** Formats an integer BDT amount with standard comma grouping and taka symbol. */
export function formatBdt(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  return `৳${safe.toLocaleString("en-US")}`;
}
