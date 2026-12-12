"use client";

import React, { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";
import {
  PLAN_TIERS,
  calculateCoachingRoi,
  formatBdt,
  type PlanId,
} from "@/lib/marketing/pricing";
import { FadeInUp } from "./MotionPrimitives";

interface RoiCalculatorSectionProps {
  onSelectPlan: (planId: PlanId) => void;
}

export function RoiCalculatorSection({
  onSelectPlan,
}: RoiCalculatorSectionProps) {
  const t = useTranslations("Landing.Roi");
  const tPricing = useTranslations("Landing.Pricing");
  const [students, setStudents] = useState(220);
  const [monthlyTuition, setMonthlyTuition] = useState(3000);

  const roi = useMemo(
    () => calculateCoachingRoi(students, monthlyTuition),
    [students, monthlyTuition]
  );

  const planNames: Record<PlanId, string> = {
    starter: tPricing("starterName"),
    growth: tPricing("growthName"),
    pro: tPricing("proName"),
  };

  const recommendedPrice = PLAN_TIERS[roi.recommendedPlan].monthlyPrice;

  return (
    <section id="roi" className="bg-white text-slate-900 py-20 lg:py-28 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <Icon name="calculate" className="text-[15px]" />
            <span>{t("eyebrow")}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            {t("title")}
          </h2>
          <p className="text-base sm:text-lg text-slate-600">{t("subhead")}</p>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Controls */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label
                    htmlFor="roi-students"
                    className="text-sm font-semibold text-slate-800"
                  >
                    {t("studentsLabel")}
                  </label>
                  <span className="rounded-lg bg-white border border-slate-200 px-3 py-1 text-sm font-bold text-[#0F6CBD]">
                    {students.toLocaleString("en-US")}
                  </span>
                </div>
                <input
                  id="roi-students"
                  type="range"
                  min={30}
                  max={1000}
                  step={10}
                  value={students}
                  onChange={(e) => setStudents(Number(e.target.value))}
                  className="w-full h-2.5 rounded-full accent-[#0F6CBD] cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1.5">
                  <span>30</span>
                  <span>250</span>
                  <span>500</span>
                  <span>1,000+</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label
                    htmlFor="roi-tuition"
                    className="text-sm font-semibold text-slate-800"
                  >
                    {t("tuitionLabel")}
                  </label>
                  <span className="rounded-lg bg-white border border-slate-200 px-3 py-1 text-sm font-bold text-[#0F6CBD]">
                    {formatBdt(monthlyTuition)}
                  </span>
                </div>
                <input
                  id="roi-tuition"
                  type="range"
                  min={1000}
                  max={8000}
                  step={250}
                  value={monthlyTuition}
                  onChange={(e) => setMonthlyTuition(Number(e.target.value))}
                  className="w-full h-2.5 rounded-full accent-[#0F6CBD] cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1.5">
                  <span>৳1,000</span>
                  <span>৳3,500</span>
                  <span>৳6,000</span>
                  <span>৳8,000</span>
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                {t("disclaimer")}
              </p>
            </div>

            {/* Live Computed Output Card */}
            <div className="lg:col-span-6 rounded-3xl bg-[#090D16] text-white p-7 sm:p-8 shadow-xl space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <p className="text-xs text-slate-400 font-medium">
                    {t("hoursLabel")}
                  </p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-sky-300 mt-1">
                    {roi.weeklyHoursSaved}{" "}
                    <span className="text-sm font-semibold text-slate-300">
                      {t("hoursUnit")}
                    </span>
                  </p>
                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <p className="text-xs text-slate-400 font-medium">
                    {t("recoveredLabel")}
                  </p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1">
                    {formatBdt(roi.monthlyRecoveredFees)}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400 font-medium">
                    {t("annualLabel")}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                    {formatBdt(roi.annualValueCreated)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 font-medium">
                    {t("recommendedLabel")}
                  </p>
                  <p className="text-base sm:text-lg font-bold text-sky-300 mt-0.5">
                    {planNames[roi.recommendedPlan]} · {formatBdt(recommendedPrice)}
                    {tPricing("perMonth")}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(roi.recommendedPlan)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F6CBD] hover:bg-[#1979cf] text-white font-semibold py-3.5 px-5 shadow-lg shadow-[#0F6CBD]/30 transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>
                  {t("ctaButton")} ({planNames[roi.recommendedPlan]})
                </span>
                <Icon name="arrow_forward" className="text-[18px]" />
              </button>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
