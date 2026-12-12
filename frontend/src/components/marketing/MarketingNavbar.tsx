"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Icon } from "@/components/ui/Icon";

interface MarketingNavbarProps {
  onStartTrial: () => void;
}

export function MarketingNavbar({ onStartTrial }: MarketingNavbarProps) {
  const t = useTranslations("Landing.Nav");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#showcase", label: t("showcase") },
    { href: "#features", label: t("features") },
    { href: "#roi", label: t("roi") },
    { href: "#pricing", label: t("pricing") },
    { href: "#faq", label: t("faq") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#090D16]/85 backdrop-blur-xl border-b border-white/10">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="inline-flex items-center bg-white rounded-xl px-2.5 py-1 shadow-xs hover:opacity-95 transition-opacity shrink-0"
        >
          <Image
            src="/images/eduflow-logo.png"
            alt="EduFlow"
            width={130}
            height={42}
            priority
            className="h-7 w-auto object-contain"
          />
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <LanguageToggle />
          <Link
            href="/login"
            className="text-sm font-medium text-slate-200 hover:text-white px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            {t("login")}
          </Link>
          <button
            type="button"
            onClick={onStartTrial}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F6CBD] hover:bg-[#1979cf] text-white text-sm font-semibold px-4 py-2.5 shadow-lg shadow-[#0F6CBD]/25 transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>{t("startTrial")}</span>
            <Icon name="arrow_forward" className="text-[17px]" />
          </button>
        </div>

        {/* Mobile menu controls */}
        <div className="flex lg:hidden items-center gap-2">
          <div className="md:hidden">
            <LanguageToggle />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Icon name={mobileOpen ? "close" : "menu"} className="text-[22px]" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#090D16]/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-xl border border-white/15 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  {t("login")}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onStartTrial();
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-[#0F6CBD] text-white text-sm font-semibold shadow-lg shadow-[#0F6CBD]/25 cursor-pointer"
                >
                  {t("startTrial")}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
