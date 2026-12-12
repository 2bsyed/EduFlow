"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";
import {
  FadeInUp,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";

export function BentoBenefitsSection() {
  const t = useTranslations("Landing.Bento");
  const [previewLang, setPreviewLang] = useState<"en" | "bn">("en");

  return (
    <section
      id="features"
      className="bg-[#F8FAFC] text-slate-900 py-20 lg:py-28 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0F6CBD]/20 bg-[#0F6CBD]/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F6CBD]">
            <Icon name="auto_awesome" className="text-[15px]" />
            <span>{t("eyebrow")}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            {t("title")}
          </h2>
          <p className="text-base sm:text-lg text-slate-600">{t("subhead")}</p>
        </FadeInUp>

        <StaggerContainer className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Fee Recovery & Receipts (Wide) */}
          <StaggerItem className="md:col-span-7">
            <SpotlightCard className="h-full rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="flex flex-col h-full justify-between gap-6">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-semibold">
                    <Icon name="account_balance_wallet" className="text-[15px]" />
                    <span>{t("feesTag")}</span>
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {t("feesTitle")}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {t("feesDesc")}
                  </p>
                </div>

                {/* Micro Payment Ledger Preview */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                  {[
                    { name: "Rafiq Islam · HSC Physics", method: "bKash", amount: "৳3,500", status: "Paid", tone: "bg-emerald-100 text-emerald-800" },
                    { name: "Nadia Akter · Medical Batch", method: "Nagad", amount: "৳4,500", status: "Paid", tone: "bg-emerald-100 text-emerald-800" },
                    { name: "Tanvir Hossain · SSC Math", method: "Due Alert", amount: "৳2,800", status: "Pending", tone: "bg-amber-100 text-amber-800" },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between gap-2 rounded-xl bg-white border border-slate-200/80 px-3.5 py-2.5 text-xs sm:text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-800 truncate">{row.name}</p>
                        <p className="text-[11px] text-slate-500">{row.method}</p>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="font-bold text-slate-900">{row.amount}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${row.tone}`}>
                          {row.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>

          {/* Card 2: 3-Second Attendance */}
          <StaggerItem className="md:col-span-5">
            <SpotlightCard
              className="h-full rounded-3xl border border-slate-800 bg-[#0F172A] text-white p-7 sm:p-8 shadow-sm hover:shadow-lg transition-shadow"
              spotlightColor="rgba(56, 189, 248, 0.16)"
            >
              <div className="flex flex-col h-full justify-between gap-6">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 text-sky-300 px-3 py-1 text-xs font-semibold">
                    <Icon name="how_to_reg" className="text-[15px]" />
                    <span>{t("attendanceTag")}</span>
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {t("attendanceTitle")}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {t("attendanceDesc")}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>Batch HSC-26 · Morning</span>
                    <span className="text-emerald-400 font-semibold">34/36 Present</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <span className="rounded-lg bg-emerald-500/20 border border-emerald-400/30 py-2 text-center text-xs font-semibold text-emerald-300">
                      Present (34)
                    </span>
                    <span className="rounded-lg bg-rose-500/15 border border-rose-400/25 py-2 text-center text-xs font-semibold text-rose-300">
                      Absent (1)
                    </span>
                    <span className="rounded-lg bg-amber-500/15 border border-amber-400/25 py-2 text-center text-xs font-semibold text-amber-300">
                      Late (1)
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>

          {/* Card 3: Results & GPA */}
          <StaggerItem className="md:col-span-4">
            <SpotlightCard className="h-full rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-xs font-semibold">
                  <Icon name="grade" className="text-[15px]" />
                  <span>{t("resultsTag")}</span>
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {t("resultsTitle")}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t("resultsDesc")}
                </p>
                <div className="pt-2 flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3">
                  <div>
                    <p className="text-xs text-slate-500">Model Test #08</p>
                    <p className="text-sm font-bold text-slate-900">Physics · Higher Math</p>
                  </div>
                  <span className="rounded-xl bg-[#0F6CBD] text-white px-3 py-1.5 text-xs font-bold">
                    GPA 5.00
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>

          {/* Card 4: Bilingual Switcher */}
          <StaggerItem className="md:col-span-4">
            <SpotlightCard className="h-full rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 text-[#0F6CBD] px-3 py-1 text-xs font-semibold">
                    <Icon name="translate" className="text-[15px]" />
                    <span>{t("bilingualTag")}</span>
                  </span>
                  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setPreviewLang("en")}
                      className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                        previewLang === "en" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewLang("bn")}
                      className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                        previewLang === "bn" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                      }`}
                    >
                      বাংলা
                    </button>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {t("bilingualTitle")}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t("bilingualDesc")}
                </p>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-700">
                  {previewLang === "en"
                    ? "Monthly Fee Collected: ৳1,42,500 · Due: ৳14,000"
                    : "মাসিক ফি সংগ্রহ: ৳১,৪২,৫০০ · বকেয়া: ৳১৪,০০০"}
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>

          {/* Card 5: Public Admissions Portal */}
          <StaggerItem className="md:col-span-4">
            <SpotlightCard className="h-full rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 text-amber-800 px-3 py-1 text-xs font-semibold">
                  <Icon name="campaign" className="text-[15px]" />
                  <span>{t("portalTag")}</span>
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {t("portalTitle")}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t("portalDesc")}
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0F6CBD] pt-1">
                  <Icon name="person_add" className="text-[17px]" />
                  <span>Inquiry → Contacted → Enrolled</span>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>

          {/* Card 6: Human-Centered Team Photo Card (Full Width Split) */}
          <StaggerItem className="md:col-span-12">
            <div className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 p-7 sm:p-10 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 text-slate-800 px-3 py-1 text-xs font-semibold">
                  <Icon name="diversity_3" className="text-[15px] text-[#0F6CBD]" />
                  <span>{t("teamTag")}</span>
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                  {t("teamTitle")}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t("teamDesc")}
                </p>
              </div>
              <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[320px] h-full">
                <Image
                  src="/images/about-team.png"
                  alt="Coaching center co-directors smiling and reviewing student performance analytics together"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
