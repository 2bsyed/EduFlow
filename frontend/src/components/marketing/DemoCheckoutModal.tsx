"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import {
  formatBdt,
  getPlanPrice,
  type BillingCycle,
  type PlanId,
} from "@/lib/marketing/pricing";

interface DemoCheckoutModalProps {
  open: boolean;
  planId: PlanId;
  billing: BillingCycle;
  mode: "trial" | "purchase";
  onClose: () => void;
  onChangePlan: (planId: PlanId) => void;
  onChangeBilling: (billing: BillingCycle) => void;
  onChangeMode: (mode: "trial" | "purchase") => void;
}

type PaymentTab = "bkash" | "nagad" | "card";

export function DemoCheckoutModal({
  open,
  planId,
  billing,
  mode,
  onClose,
  onChangePlan,
  onChangeBilling,
  onChangeMode,
}: DemoCheckoutModalProps) {
  const t = useTranslations("Landing.Checkout");
  const tPricing = useTranslations("Landing.Pricing");
  const [method, setMethod] = useState<PaymentTab>("bkash");
  const [accountRef, setAccountRef] = useState("01712-345678");
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const handleClose = () => {
    setConfirmedRef(null);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setConfirmedRef(null);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const planNames: Record<PlanId, string> = {
    starter: tPricing("starterName"),
    growth: tPricing("growthName"),
    pro: tPricing("proName"),
  };

  const price = getPlanPrice(planId, billing);
  const dueNow =
    mode === "trial"
      ? 0
      : billing === "annual"
      ? price.annualTotal
      : price.monthlyDisplay;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmedRef(`EF-${planId.toUpperCase()}-${randomCode}`);
  };

  const registerHref = `/register?plan=${planId}&billing=${billing}&mode=${mode}`;

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-checkout-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl rounded-3xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="bg-[#090D16] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 text-sky-300 px-2.5 py-0.5 text-[11px] font-semibold">
                  <Icon name="shopping_bag" className="text-[14px]" />
                  <span>{t("demoBadge")}</span>
                </span>
                <h3
                  id="demo-checkout-title"
                  className="text-xl font-bold text-white mt-2"
                >
                  {t("title")}
                </h3>
                <p className="text-xs text-slate-300 mt-1">{t("subtitle")}</p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={t("close")}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            {confirmedRef ? (
              <div className="p-6 sm:p-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <Icon name="check_circle" className="text-[36px]" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-slate-900">
                    {t("successTitle")}
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    {t("successSub")}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t("receiptId")}</span>
                    <span className="font-mono font-bold text-slate-900">
                      {confirmedRef}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Plan</span>
                    <span className="font-semibold text-slate-900">
                      {planNames[planId]} ({billing === "annual" ? t("annualOption") : t("monthlyOption")})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t("dueToday")}</span>
                    <span className="font-bold text-emerald-700">
                      {formatBdt(dueNow)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    href={registerHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F6CBD] hover:bg-[#115ea3] text-white font-semibold py-3.5 px-5 shadow-md transition-colors"
                  >
                    <span>{t("proceedRegister")}</span>
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-xl border border-slate-300 px-5 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {t("close")}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="p-6 space-y-5">
                {/* Plan Selector Pills */}
                <div className="grid grid-cols-3 gap-2">
                  {(["starter", "growth", "pro"] as PlanId[]).map((id) => {
                    const p = getPlanPrice(id, billing);
                    const active = planId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onChangePlan(id)}
                        className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                          active
                            ? "border-[#0F6CBD] bg-[#0F6CBD]/5 ring-2 ring-[#0F6CBD]/20"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <p className="text-xs font-bold text-slate-900">
                          {planNames[id]}
                        </p>
                        <p className="text-sm font-extrabold text-[#0F6CBD] mt-0.5">
                          {formatBdt(p.monthlyDisplay)}
                          <span className="text-[11px] font-normal text-slate-500">
                            {tPricing("perMonth")}
                          </span>
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Mode + Billing Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-100 p-1 grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => onChangeMode("trial")}
                      className={`rounded-lg py-2 px-2 text-xs font-semibold transition-colors cursor-pointer ${
                        mode === "trial"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-600"
                      }`}
                    >
                      {t("modeTrial")}
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeMode("purchase")}
                      className={`rounded-lg py-2 px-2 text-xs font-semibold transition-colors cursor-pointer ${
                        mode === "purchase"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-600"
                      }`}
                    >
                      {t("modePurchase")}
                    </button>
                  </div>

                  <div className="rounded-xl bg-slate-100 p-1 grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => onChangeBilling("monthly")}
                      className={`rounded-lg py-2 px-2 text-xs font-semibold transition-colors cursor-pointer ${
                        billing === "monthly"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-600"
                      }`}
                    >
                      {t("monthlyOption")}
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeBilling("annual")}
                      className={`rounded-lg py-2 px-2 text-xs font-semibold transition-colors cursor-pointer ${
                        billing === "annual"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-600"
                      }`}
                    >
                      {t("annualOption")}
                    </button>
                  </div>
                </div>

                {/* Payment Method Simulation when Purchase mode active */}
                {mode === "purchase" && (
                  <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {t("methodLabel")}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: "bkash", label: t("methodBkash") },
                          { id: "nagad", label: t("methodNagad") },
                          { id: "card", label: t("methodCard") },
                        ] as Array<{ id: PaymentTab; label: string }>
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setMethod(tab.id)}
                          className={`rounded-xl py-2 px-3 text-xs font-bold border transition-colors cursor-pointer ${
                            method === tab.id
                              ? "border-[#0F6CBD] bg-white text-[#0F6CBD] shadow-2xs"
                              : "border-slate-200 bg-white/60 text-slate-600"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                    <div>
                      <label
                        htmlFor="demo-wallet-ref"
                        className="block text-[11px] font-medium text-slate-600 mb-1"
                      >
                        {t("accountHint")}
                      </label>
                      <input
                        id="demo-wallet-ref"
                        type="text"
                        required
                        value={accountRef}
                        onChange={(e) => setAccountRef(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#0F6CBD] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Summary Box */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {t("dueToday")}
                    </p>
                    <p className="text-2xl font-extrabold text-slate-900">
                      {formatBdt(dueNow)}
                    </p>
                  </div>
                  <div className="text-right text-xs text-slate-600">
                    <p>{t("trialNote")}</p>
                    <p className="font-semibold text-slate-900">
                      {formatBdt(price.monthlyDisplay)} {t("afterTrial")}
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F6CBD] hover:bg-[#115ea3] text-white font-semibold py-3.5 px-5 shadow-lg shadow-[#0F6CBD]/25 transition-all active:scale-[0.98] cursor-pointer"
                >
                  <span>
                    {mode === "trial" ? t("startWorkspace") : t("simulatePay")}
                  </span>
                  <Icon name="arrow_forward" className="text-[18px]" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
