"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { FloatingBadge } from "./MotionPrimitives";

interface HeroSectionProps {
  onStartTrial: () => void;
}

const AVATARS = [
  { src: "/images/avatars/nusrat.png", alt: "Nusrat Jahan — Coaching Director" },
  { src: "/images/avatars/ahmed.png", alt: "Prof. Riaz Ahmed — Physics Faculty" },
  { src: "/images/avatars/tanvir.png", alt: "Tanvir Hasan — Academy Co-Founder" },
  { src: "/images/avatars/safa.png", alt: "Safa Karim — Academic Coordinator" },
];

export function HeroSection({ onStartTrial }: HeroSectionProps) {
  const t = useTranslations("Landing.Hero");
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-[#090D16] text-white overflow-hidden pt-14 pb-20 lg:pt-20 lg:pb-28 border-b border-white/10">
      {/* Subtle animated cobalt & emerald atmospheric glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 w-[620px] h-[620px] rounded-full bg-[#0F6CBD]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 w-[460px] h-[460px] rounded-full bg-emerald-500/10 blur-[120px]"
      />
      {/* Architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Copy Column */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-7"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{t("badge")}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.12] text-white">
            {t("headline")}{" "}
            <span className="bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-emerald-300 bg-clip-text text-transparent">
              {t("headlineHighlight")}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
            {t("subhead")}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={onStartTrial}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F6CBD] hover:bg-[#1979cf] text-white font-semibold text-sm sm:text-base px-6 py-4 shadow-xl shadow-[#0F6CBD]/30 transition-all hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <span>{t("ctaPrimary")}</span>
              <Icon name="arrow_forward" className="text-[19px]" />
            </button>
            <a
              href="#showcase"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm sm:text-base px-6 py-4 backdrop-blur-md transition-colors"
            >
              <Icon name="play_circle" className="text-[20px] text-sky-300" />
              <span>{t("ctaSecondary")}</span>
            </a>
          </div>

          {/* Human avatars + trust line */}
          <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-white/10">
            <div className="flex -space-x-2.5">
              {AVATARS.map((avatar) => (
                <div
                  key={avatar.src}
                  className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#090D16] bg-slate-800 shrink-0"
                >
                  <Image
                    src={avatar.src}
                    alt={avatar.alt}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xs leading-snug">
              {t("trustLine")}
            </p>
          </div>
        </motion.div>

        {/* Right Visual Column: Real Classroom Educator + Live Floating KPIs */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative"
        >
          <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl shadow-black/60 aspect-[16/11] sm:aspect-[16/10]">
            <Image
              src="/images/hero.png"
              alt="Coaching center director reviewing live EduFlow analytics on a tablet inside an active classroom"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090D16]/90 via-[#090D16]/15 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#090D16]/80 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-xs text-slate-200">
                <Icon name="verified" className="text-[16px] text-emerald-400" />
                <span>{t("photoCaption")}</span>
              </div>
            </div>
          </div>

          {/* Floating KPI Card 1 */}
          <FloatingBadge
            className="hidden sm:flex items-center gap-3 absolute -top-5 -left-4 rounded-2xl bg-white text-slate-900 px-4 py-3 shadow-2xl border border-slate-200/80"
            delay={0}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Icon name="payments" className="text-[22px]" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
                {t("kpiFeeLabel")}
              </p>
              <p className="text-lg font-bold text-slate-900 leading-tight">
                {t("kpiFeeValue")}
              </p>
            </div>
          </FloatingBadge>

          {/* Floating KPI Card 2 */}
          <FloatingBadge
            className="hidden sm:flex items-center gap-3 absolute -bottom-5 -right-3 rounded-2xl bg-[#0F172A]/95 backdrop-blur-xl text-white px-4 py-3 shadow-2xl border border-white/15"
            delay={0.9}
          >
            <div className="w-10 h-10 rounded-xl bg-[#0F6CBD]/25 text-sky-300 flex items-center justify-center">
              <Icon name="how_to_reg" className="text-[22px]" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                {t("kpiAttLabel")}
              </p>
              <p className="text-lg font-bold text-white leading-tight">
                {t("kpiAttValue")}
              </p>
            </div>
          </FloatingBadge>
        </motion.div>
      </div>
    </section>
  );
}
