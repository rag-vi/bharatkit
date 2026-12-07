"use client";

import React, { useState } from "react";

export function SalaryCalculator() {
  const [annualCtc, setAnnualCtc] = useState<string>("800000");
  const [basicPct, setBasicPct] = useState<string>("50");
  const [includePf, setIncludePf] = useState<boolean>(true);
  const [profTax, setProfTax] = useState<string>("200");

  const ctc = Math.max(0, parseFloat(annualCtc) || 0);
  const basicRatio = Math.min(100, Math.max(0, parseFloat(basicPct) || 0)) / 100;
  const monthlyPt = Math.max(0, parseFloat(profTax) || 0);

  const monthlyGross = ctc / 12;
  const monthlyBasic = monthlyGross * basicRatio;
  // Employee PF is 12% of Basic (capped at ₹1,800/mo if basic >= ₹15,000)
  const monthlyPf = includePf ? Math.min(1800, monthlyBasic * 0.12) : 0;

  // Approximate FY 2026-27 New Tax Regime (₹75,000 standard deduction, Section 87A rebate up to ₹12L taxable income)
  const taxableIncome = Math.max(0, ctc - 75000);
  let annualTax = 0;
  if (taxableIncome > 1200000) {
    if (taxableIncome > 400000) annualTax += Math.min(400000, taxableIncome - 400000) * 0.05;
    if (taxableIncome > 800000) annualTax += Math.min(400000, taxableIncome - 800000) * 0.10;
    if (taxableIncome > 1200000) annualTax += Math.min(400000, taxableIncome - 1200000) * 0.15;
    if (taxableIncome > 1600000) annualTax += Math.min(400000, taxableIncome - 1600000) * 0.20;
    if (taxableIncome > 2000000) annualTax += Math.min(400000, taxableIncome - 2000000) * 0.25;
    if (taxableIncome > 2400000) annualTax += (taxableIncome - 2400000) * 0.30;
    annualTax *= 1.04; // 4% Health & Education Cess
  }

  const monthlyTax = annualTax / 12;
  const monthlyInHand = Math.max(0, monthlyGross - monthlyPf - monthlyPt - monthlyTax);

  const fmt = (val: number) => Math.round(val).toLocaleString("en-IN");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Annual CTC (₹)
          </label>
          <input
            type="number"
            min="0"
            value={annualCtc}
            onChange={(e) => setAnnualCtc(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Basic Pay (% of CTC)
          </label>
          <input
            type="number"
            min="10"
            max="100"
            value={basicPct}
            onChange={(e) => setBasicPct(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Monthly Prof. Tax (₹)
          </label>
          <input
            type="number"
            min="0"
            value={profTax}
            onChange={(e) => setProfTax(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={includePf}
          onChange={(e) => setIncludePf(e.target.checked)}
          className="w-4 h-4 accent-orange-600 rounded"
        />
        <span>Deduct Employee EPF (12% of Basic, capped at ₹1,800/month)</span>
      </label>

      <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 text-center space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-orange-800">
          Estimated Monthly In-Hand Salary
        </p>
        <p className="text-3xl font-extrabold text-slate-900">₹{fmt(monthlyInHand)}</p>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2.5 text-sm">
        <div className="flex justify-between text-slate-600">
          <span>Monthly Gross</span>
          <span className="font-semibold text-slate-900">₹{fmt(monthlyGross)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Employee PF Deduction</span>
          <span className="text-red-600">- ₹{fmt(monthlyPf)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Professional Tax</span>
          <span className="text-red-600">- ₹{fmt(monthlyPt)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Est. Income Tax (New Regime)</span>
          <span className="text-red-600">- ₹{fmt(monthlyTax)}</span>
        </div>
        <p className="text-xs text-slate-500 pt-2 border-t border-slate-200">
          Assumes New Tax Regime with ₹75,000 standard deduction and Section 87A rebate up to ₹12L net taxable income. Excludes employer PF/gratuity components if embedded in CTC.
        </p>
      </div>
    </div>
  );
}