"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { FadeInUp } from "./MotionPrimitives";

type RoleKey = "owner" | "teacher" | "student";

export function InteractiveShowcase() {
  const t = useTranslations("Landing.Showcase");
  const prefersReduced = useReducedMotion();
  const [activeRole, setActiveRole] = useState<RoleKey>("owner");
  const [showFeesView, setShowFeesView] = useState(false);

  const roles: Record<
    RoleKey,
    {
      label: string;
      icon: string;
      title: string;
      desc: string;
      points: string[];
      image: string;
      alt: string;
      urlSlug: string;
      extraToggleLabel?: string;
      extraImage?: string;
      extraAlt?: string;
    }
  > = {
    owner: {
      label: t("ownerTab"),
      icon: "admin_panel_settings",
      title: t("ownerTitle"),
      desc: t("ownerDesc"),
      points: [t("ownerPoint1"), t("ownerPoint2"), t("ownerPoint3")],
      image: "/images/showcase/owner-dashboard.png",
      alt: "EduFlow Owner Dashboard showing monthly revenue, pending fees, and active batches",
      urlSlug: "app.eduflow.bd/dashboard",
      extraToggleLabel: "Fees Ledger",
      extraImage: "/images/showcase/fees-ledger.png",
      extraAlt: "EduFlow Fees Ledger with bKash, Nagad, and cash receipt tracking",
    },
    teacher: {
      label: t("teacherTab"),
      icon: "co_present",
      title: t("teacherTitle"),
      desc: t("teacherDesc"),
      points: [t("teacherPoint1"), t("teacherPoint2"), t("teacherPoint3")],
      image: "/images/showcase/teacher-dashboard.png",
      alt: "EduFlow Teacher Portal showing assigned batches, daily timetable, and marking tools",
      urlSlug: "app.eduflow.bd/teacher",
    },
    student: {
      label: t("studentTab"),
      icon: "school",
      title: t("studentTitle"),
      desc: t("studentDesc"),
      points: [t("studentPoint1"), t("studentPoint2"), t("studentPoint3")],
      image: "/images/showcase/student-dashboard.png",
      alt: "EduFlow Student Portal showing grades, fee receipts, and attendance",
      urlSlug: "app.eduflow.bd/student",
      extraToggleLabel: "Attendance Calendar",
      extraImage: "/images/showcase/attendance-calendar.png",
      extraAlt: "EduFlow monthly student attendance calendar heatmap",
    },
  };

  const current = roles[activeRole];
  const activeImage =
    showFeesView && current.extraImage ? current.extraImage : current.image;
  const activeAlt =
    showFeesView && current.extraAlt ? current.extraAlt : current.alt;

  return (
    <section
      id="showcase"
      className="relative bg-[#090D16] text-white py-20 lg:py-28 border-b border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full bg-[#0F6CBD]/15 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <Icon name="devices" className="text-[15px]" />
            <span>{t("eyebrow")}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {t("title")}
          </h2>
          <p className="text-base sm:text-lg text-slate-300">{t("subhead")}</p>
        </FadeInUp>

        {/* Animated Role Switcher Pills */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="EduFlow role portals"
            className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
          >
            {(Object.keys(roles) as RoleKey[]).map((key) => {
              const selected = activeRole === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveRole(key);
                    setShowFeesView(false);
                  }}
                  className={`relative px-4 sm:px-6 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    selected ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="showcase-role-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#0F6CBD] shadow-lg shadow-[#0F6CBD]/30"
                    />
                  )}
                  <Icon name={roles[key].icon} className="relative z-10 text-[18px]" />
                  <span className="relative z-10">{roles[key].label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Showcase Frame */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {current.desc}
                </p>
                <ul className="space-y-3 pt-1">
                  {current.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-slate-200"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                        <Icon name="check" className="text-[14px]" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              {current.extraImage && (
                <button
                  type="button"
                  onClick={() => setShowFeesView((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  <Icon name="swap_horiz" className="text-[18px] text-sky-300" />
                  <span>
                    {showFeesView ? "Back to Dashboard" : current.extraToggleLabel}
                  </span>
                </button>
              )}
              <Link
                href="/showcase"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-sky-200 transition-colors"
              >
                <span>{t("exploreLive")}</span>
                <Icon name="open_in_new" className="text-[16px]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/15 bg-slate-900/90 shadow-2xl shadow-black/70 overflow-hidden">
              {/* Browser Chrome */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-1 text-[11px] font-mono text-slate-300">
                  {current.urlSlug}
                </div>
                <span className="text-[11px] font-medium text-emerald-400">
                  Live UI
                </span>
              </div>

              <div className="relative aspect-[16/10] bg-slate-950">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeImage}
                      alt={activeAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
