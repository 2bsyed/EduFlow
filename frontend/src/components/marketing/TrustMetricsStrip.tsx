"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";
import {
  AnimatedCounter,
  FadeInUp,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";

export function TrustMetricsStrip() {
  const t = useTranslations("Landing.Trust");

  const stats = [
    {
      value: Number(t("stat1Value")),
      suffix: t("stat1Suffix"),
      label: t("stat1Label"),
      icon: "apartment",
    },
    {
      value: Number(t("stat2Value")),
      suffix: t("stat2Suffix"),
      label: t("stat2Label"),
      icon: "groups",
    },
    {
      value: Number(t("stat3Value")),
      suffix: t("stat3Suffix"),
      label: t("stat3Label"),
      icon: "schedule",
    },
    {
      value: Number(t("stat4Value")),
      suffix: t("stat4Suffix"),
      label: t("stat4Label"),
      icon: "translate",
    },
  ];

  const archetypes = [
    t("archetype1"),
    t("archetype2"),
    t("archetype3"),
    t("archetype4"),
    t("archetype5"),
  ];

  return (
    <section className="bg-white border-b border-slate-200/80 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <FadeInUp>
          <p className="text-center text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
            {t("headline")}
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {stats.map((item) => (
            <StaggerItem key={item.label}>
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 text-center hover:border-[#0F6CBD]/40 hover:bg-white hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#0F6CBD]/10 text-[#0F6CBD] flex items-center justify-center mx-auto mb-3">
                  <Icon name={item.icon} className="text-[22px]" />
                </div>
                <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                  <AnimatedCounter target={item.value} suffix={item.suffix} />
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 font-medium">
                  {item.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Coaching center categories */}
        <FadeInUp delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {archetypes.map((label) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs"
              >
                <Icon name="check_circle" className="text-[15px] text-[#10B981]" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
