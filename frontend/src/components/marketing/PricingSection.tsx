"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import {
  formatBdt,
  getPlanPrice,
  type BillingCycle,
  type PlanId,
} from "@/lib/marketing/pricing";
import {
  FadeInUp,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";

interface PricingSectionProps {
  billing: BillingCycle;
  onBillingChange: (billing: BillingCycle) => void;
  onSelectPlan: (planId: PlanId, mode: "trial" | "purchase") => void;
}

export function PricingSection({
  billing,
  onBillingChange,
  onSelectPlan,
}: PricingSectionProps) {
  const t = useTranslations("Landing.Pricing");

  const plans: Array<{
    id: PlanId;
    name: string;
    sub: string;
    cap: string;
    features: string[];
    featured?: boolean;
  }> = [
    {
      id: "starter",
      name: t("starterName"),
      sub: t("starterSub"),
      cap: t("starterCap"),
      features: [
        t("starterF1"),
        t("starterF2"),
        t("starterF3"),
        t("starterF4"),
        t("starterF5"),
      ],
    },
    {
      id: "growth",
      name: t("growthName"),
      sub: t("growthSub"),
      cap: t("growthCap"),
      featured: true,
      features: [
        t("growthF1"),
        t("growthF2"),
        t("growthF3"),
        t("growthF4"),
        t("growthF5"),
        t("growthF6"),
      ],
    },
    {
      id: "pro",
      name: t("proName"),
      sub: t("proSub"),
      cap: t("proCap"),
      features: [
        t("proF1"),
        t("proF2"),
        t("proF3"),
        t("proF4"),
        t("proF5"),
        t("proF6"),
      ],
    },
  ];

  const includedEverywhere = [
    t("compare1"),
    t("compare2"),
    t("compare3"),
    t("compare4"),
  ];

  return (
    <section
      id="pricing"
      className="relative bg-[#090D16] text-white py-20 lg:py-28 border-b border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-[#0F6CBD]/20 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <Icon name="sell" className="text-[15px]" />
            <span>{t("eyebrow")}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {t("title")}
          </h2>
          <p className="text-base sm:text-lg text-slate-300">{t("subhead")}</p>
        </FadeInUp>

        {/* Billing Cycle Toggle */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-2xl border border-white/15 bg-white/5 p-1.5 backdrop-blur-md">
            {(["monthly", "annual"] as BillingCycle[]).map((cycle) => {
              const active = billing === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  onClick={() => onBillingChange(cycle)}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer ${
                    active ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-billing-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#0F6CBD] shadow-lg shadow-[#0F6CBD]/30"
                    />
                  )}
                  <span className="relative z-10">
                    {cycle === "monthly" ? t("monthly") : t("annual")}
                  </span>
                  {cycle === "annual" && (
                    <span className="relative z-10 rounded-full bg-emerald-400/20 border border-emerald-300/30 text-emerald-300 px-2.5 py-0.5 text-[11px] font-bold">
                      {t("annualBadge")}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Tier Cards */}
        <StaggerContainer className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan) => {
            const breakdown = getPlanPrice(plan.id, billing);

            return (
              <StaggerItem key={plan.id} className="flex">
                <SpotlightCard
                  spotlightColor={
                    plan.featured
                      ? "rgba(56, 189, 248, 0.22)"
                      : "rgba(255, 255, 255, 0.08)"
                  }
                  className={`w-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                    plan.featured
                      ? "bg-gradient-to-b from-[#0F2442] to-[#0B1528] border-2 border-[#38BDF8]/70 shadow-2xl shadow-[#0F6CBD]/25"
                      : "bg-white/[0.04] border border-white/12"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-2xl font-bold text-white">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="rounded-full bg-emerald-400 text-slate-950 px-3 py-1 text-xs font-extrabold uppercase tracking-wide">
                          {t("mostPopular")}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm text-slate-300 min-h-[42px]">
                      {plan.sub}
                    </p>

                    <div className="mt-6 pb-6 border-b border-white/10">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                          {formatBdt(breakdown.monthlyDisplay)}
                        </span>
                        <span className="text-sm text-slate-400 font-medium">
                          {t("perMonth")}
                        </span>
                      </div>

                      {billing === "annual" ? (
                        <p className="mt-2 text-xs text-emerald-300 font-medium">
                          {t("billedAnnually")} {formatBdt(breakdown.annualTotal)} ·{" "}
                          {t("savePrefix")} {formatBdt(breakdown.savingsPerYear)}
                          {t("perYear")}
                        </p>
                      ) : (
                        <p className="mt-2 text-xs text-slate-400 font-medium">
                          {plan.cap}
                        </p>
                      )}

                      {billing === "annual" && (
                        <p className="mt-1 text-xs text-slate-300 font-medium">
                          {plan.cap}
                        </p>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-sm text-slate-200"
                        >
                          <Icon
                            name="check_circle"
                            className={`text-[18px] shrink-0 mt-0.5 ${
                              plan.featured ? "text-emerald-400" : "text-sky-400"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.id, "purchase")}
                      className={`w-full rounded-xl py-3.5 px-5 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer ${
                        plan.featured
                          ? "bg-[#0F6CBD] hover:bg-[#1979cf] text-white shadow-xl shadow-[#0F6CBD]/35"
                          : "bg-white text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      <span>{t("selectPlan")}</span>
                      <Icon name="arrow_forward" className="text-[18px]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.id, "trial")}
                      className="w-full rounded-xl py-2.5 px-4 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      {t("startTrial")}
                    </button>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Risk-reversal strip & universal comparison */}
        <FadeInUp delay={0.15} className="mt-12 space-y-6">
          <p className="text-center text-sm text-slate-300 font-medium">
            {t("guarantee")}
          </p>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 text-center mb-4">
              {t("compareTitle")}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {includedEverywhere.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-2.5 text-xs sm:text-sm text-slate-200"
                >
                  <Icon name="verified_user" className="text-[17px] text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
