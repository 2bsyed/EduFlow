"use client";

import React, { useState } from "react";
import type { BillingCycle, PlanId } from "@/lib/marketing/pricing";
import { MarketingNavbar } from "./MarketingNavbar";
import { HeroSection } from "./HeroSection";
import { TrustMetricsStrip } from "./TrustMetricsStrip";
import { InteractiveShowcase } from "./InteractiveShowcase";
import { BentoBenefitsSection } from "./BentoBenefitsSection";
import { RoiCalculatorSection } from "./RoiCalculatorSection";
import { PricingSection } from "./PricingSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { MigrationFaqFooter } from "./MigrationFaqFooter";
import { DemoCheckoutModal } from "./DemoCheckoutModal";

export function LandingPageClient() {
  const [billing, setBilling] = useState<BillingCycle>("annual");
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("growth");
  const [checkoutMode, setCheckoutMode] = useState<"trial" | "purchase">(
    "trial"
  );
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (plan: PlanId, mode: "trial" | "purchase") => {
    setSelectedPlan(plan);
    setCheckoutMode(mode);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-900 font-sans antialiased overflow-x-hidden selection:bg-[#0F6CBD] selection:text-white">
      <MarketingNavbar onStartTrial={() => openModal("growth", "trial")} />

      <main>
        <HeroSection onStartTrial={() => openModal("growth", "trial")} />
        <TrustMetricsStrip />
        <InteractiveShowcase />
        <BentoBenefitsSection />
        <RoiCalculatorSection
          onSelectPlan={(plan) => openModal(plan, "purchase")}
        />
        <PricingSection
          billing={billing}
          onBillingChange={setBilling}
          onSelectPlan={openModal}
        />
        <TestimonialsSection />
        <MigrationFaqFooter
          onClaimMigration={() => openModal("growth", "trial")}
          onStartTrial={() => openModal("growth", "trial")}
        />
      </main>

      <DemoCheckoutModal
        open={modalOpen}
        planId={selectedPlan}
        billing={billing}
        mode={checkoutMode}
        onClose={() => setModalOpen(false)}
        onChangePlan={setSelectedPlan}
        onChangeBilling={setBilling}
        onChangeMode={setCheckoutMode}
      />
    </div>
  );
}
