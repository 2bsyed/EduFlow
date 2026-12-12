"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { FadeInUp } from "./MotionPrimitives";

interface MigrationFaqFooterProps {
  onClaimMigration: () => void;
  onStartTrial: () => void;
}

const TEAM_AVATARS = [
  { src: "/images/avatars/nusrat.png", alt: "Onboarding specialist Nusrat" },
  { src: "/images/avatars/ahmed.png", alt: "Academic migration lead Ahmed" },
  { src: "/images/avatars/tanvir.png", alt: "Setup engineer Tanvir" },
  { src: "/images/avatars/safa.png", alt: "Support specialist Safa" },
];

export function MigrationFaqFooter({
  onClaimMigration,
  onStartTrial,
}: MigrationFaqFooterProps) {
  const tMig = useTranslations("Landing.Migration");
  const tFaq = useTranslations("Landing.Faq");
  const tCta = useTranslations("Landing.FinalCta");
  const tFoot = useTranslations("Landing.Footer");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: tFaq("q1"), a: tFaq("a1") },
    { q: tFaq("q2"), a: tFaq("a2") },
    { q: tFaq("q3"), a: tFaq("a3") },
    { q: tFaq("q4"), a: tFaq("a4") },
    { q: tFaq("q5"), a: tFaq("a5") },
  ];

  return (
    <>
      {/* 24-HOUR WHITE-GLOVE MIGRATION BANNER */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 lg:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-700 px-3.5 py-1 text-xs font-semibold">
                  <Icon name="bolt" className="text-[15px]" />
                  <span>{tMig("badge")}</span>
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-snug">
                  {tMig("title")}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {tMig("subhead")}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {[tMig("point1"), tMig("point2"), tMig("point3")].map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-800"
                    >
                      <Icon name="check_circle" className="text-[18px] text-emerald-600 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-[#090D16] text-white p-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {TEAM_AVATARS.map((av) => (
                      <div
                        key={av.src}
                        className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-[#090D16]"
                      >
                        <Image
                          src={av.src}
                          alt={av.alt}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-300 leading-snug">
                    Dedicated EduFlow onboarding specialists
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClaimMigration}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F6CBD] hover:bg-[#1979cf] text-white font-semibold py-3.5 px-5 shadow-lg shadow-[#0F6CBD]/30 transition-all active:scale-[0.98] cursor-pointer"
                >
                  <span>{tMig("cta")}</span>
                  <Icon name="arrow_forward" className="text-[18px]" />
                </button>
                <p className="text-xs text-slate-400 text-center">{tMig("note")}</p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section id="faq" className="bg-white py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
              <Icon name="help" className="text-[15px] text-[#0F6CBD]" />
              <span>{tFaq("eyebrow")}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {tFaq("title")}
            </h2>
            <p className="text-base text-slate-600">{tFaq("subhead")}</p>
          </FadeInUp>

          <div className="mt-10 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-100/70 transition-colors cursor-pointer"
                  >
                    <span className="font-semibold text-slate-900 text-sm sm:text-base">
                      {item.q}
                    </span>
                    <Icon
                      name={isOpen ? "remove" : "add"}
                      className="text-[20px] text-[#0F6CBD] shrink-0"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL HIGH-CONTRAST CTA */}
      <section className="relative bg-[#090D16] text-white py-20 lg:py-24 overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0F6CBD]/25 via-transparent to-emerald-500/10"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <FadeInUp className="space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {tCta("title")}
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              {tCta("subhead")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={onStartTrial}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F6CBD] hover:bg-[#1979cf] text-white font-semibold px-7 py-4 shadow-xl shadow-[#0F6CBD]/30 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{tCta("primaryCta")}</span>
                <Icon name="arrow_forward" className="text-[18px]" />
              </button>
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold px-7 py-4 transition-colors"
              >
                <span>{tCta("secondaryCta")}</span>
              </a>
            </div>
            <p className="text-xs text-slate-400">{tCta("note")}</p>
          </FadeInUp>
        </div>
      </section>

      {/* ZERO-DEAD-LINK FOOTER */}
      <footer className="bg-slate-950 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center bg-white rounded-xl px-2.5 py-1"
            >
              <Image
                src="/images/eduflow-logo.png"
                alt="EduFlow"
                width={130}
                height={42}
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              {tFoot("tagline")}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-semibold text-white">
              {tFoot("productTitle")}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  {tFoot("features")}
                </a>
              </li>
              <li>
                <a href="#showcase" className="hover:text-white transition-colors">
                  {tFoot("showcase")}
                </a>
              </li>
              <li>
                <a href="#roi" className="hover:text-white transition-colors">
                  {tFoot("roi")}
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  {tFoot("pricing")}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  {tFoot("faq")}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-semibold text-white">
              {tFoot("portalTitle")}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  {tFoot("login")}
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  {tFoot("register")}
                </Link>
              </li>
              <li>
                <Link href="/showcase" className="hover:text-white transition-colors">
                  {tFoot("institutePortal")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-white">
              {tFoot("languageTitle")}
            </h4>
            <LanguageToggle />
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>{tFoot("copyright")}</p>
            <p>Starter ৳1,500 · Growth ৳3,500 · Pro ৳7,500</p>
          </div>
        </div>
      </footer>
    </>
  );
}
