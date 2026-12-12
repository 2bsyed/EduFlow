import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  PLAN_TIERS,
  getPlanPrice,
  calculateCoachingRoi,
  formatBdt,
} from "./pricing.ts";

describe("EduFlow pricing catalog", () => {
  it("exposes exact Starter (1500), Growth (3500), and Pro (7500) monthly rates", () => {
    assert.equal(PLAN_TIERS.starter.monthlyPrice, 1500);
    assert.equal(PLAN_TIERS.growth.monthlyPrice, 3500);
    assert.equal(PLAN_TIERS.pro.monthlyPrice, 7500);
    assert.equal(PLAN_TIERS.growth.isPopular, true);
  });

  it("computes annual 2-months-free pricing accurately", () => {
    const starter = getPlanPrice("starter", "annual");
    assert.equal(starter.monthlyDisplay, 1250);
    assert.equal(starter.annualTotal, 15000);
    assert.equal(starter.savingsPerYear, 3000);

    const growth = getPlanPrice("growth", "annual");
    assert.equal(growth.monthlyDisplay, 2917);
    assert.equal(growth.annualTotal, 35000);
    assert.equal(growth.savingsPerYear, 7000);

    const pro = getPlanPrice("pro", "annual");
    assert.equal(pro.monthlyDisplay, 6250);
    assert.equal(pro.annualTotal, 75000);
    assert.equal(pro.savingsPerYear, 15000);
  });

  it("returns standard monthly totals when billing is monthly", () => {
    const growthMonthly = getPlanPrice("growth", "monthly");
    assert.equal(growthMonthly.monthlyDisplay, 3500);
    assert.equal(growthMonthly.annualTotal, 42000);
    assert.equal(growthMonthly.savingsPerYear, 0);
  });
});

describe("Coaching ROI calculator", () => {
  it("recommends starter for <=100 students, growth for 101-500, and pro above 500", () => {
    assert.equal(calculateCoachingRoi(80, 2500).recommendedPlan, "starter");
    assert.equal(calculateCoachingRoi(100, 2500).recommendedPlan, "starter");
    assert.equal(calculateCoachingRoi(101, 2500).recommendedPlan, "growth");
    assert.equal(calculateCoachingRoi(500, 2500).recommendedPlan, "growth");
    assert.equal(calculateCoachingRoi(501, 2500).recommendedPlan, "pro");
  });

  it("clamps invalid negative or zero inputs safely", () => {
    const clamped = calculateCoachingRoi(-20, 0);
    assert.ok(clamped.weeklyHoursSaved > 0);
    assert.ok(clamped.monthlyRecoveredFees >= 0);
    assert.equal(clamped.recommendedPlan, "starter");
  });

  it("computes positive recovered revenue and time saved for realistic coaching centers", () => {
    const roi = calculateCoachingRoi(250, 3000);
    assert.ok(roi.weeklyHoursSaved >= 8);
    assert.ok(roi.monthlyRecoveredFees > 3500);
    assert.equal(roi.annualValueCreated, roi.monthlyRecoveredFees * 12);
  });
});

describe("BDT formatting", () => {
  it("formats currency cleanly with taka symbol", () => {
    assert.equal(formatBdt(1500), "৳1,500");
    assert.equal(formatBdt(35000), "৳35,000");
  });
});
