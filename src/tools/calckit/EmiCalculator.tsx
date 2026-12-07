"use client";

import React, { useState } from "react";

export function EmiCalculator() {
  const [principal, setPrincipal] = useState<string>("500000");
  const [annualRate, setAnnualRate] = useState<string>("9.5");
  const [tenureYears, setTenureYears] = useState<string>("5");

  const P = Math.max(0, parseFloat(principal) || 0);
  const annual = Math.max(0, parseFloat(annualRate) || 0);
  const years = Math.max(0.1, parseFloat(tenureYears) || 0);

  const months = Math.round(years * 12);
  const monthlyRate = annual / 12 / 100;

  let emi = 0;
  if (P > 0 && months > 0) {
    if (monthlyRate === 0) {
      emi = P / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (P * monthlyRate * factor) / (factor - 1);
    }
  }

  const totalPayment = emi * months;
  const totalInterest = Math.max(0, totalPayment - P);
  const principalPct = totalPayment > 0 ? Math.round((P / totalPayment) * 100) : 100;

  const fmt = (val: number) =>
    Math.round(val).toLocaleString("en-IN");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Loan Amount (₹)
          </label>
          <input
            type="number"
            min="0"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Interest Rate (% p.a.)
          </label>
          <input
            type="number"
            min="0"
            max="50"
            step="0.1"
            value={annualRate}
            onChange={(e) => setAnnualRate(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Tenure (Years)
          </label>
          <input
            type="number"
            min="1"
            max="40"
            step="1"
            value={tenureYears}
            onChange={(e) => setTenureYears(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* Primary EMI Highlight */}
      <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 text-center space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-orange-800">
          Monthly EMI ({months} months)
        </p>
        <p className="text-3xl font-extrabold text-slate-900">₹{fmt(emi)}</p>
      </div>

      {/* Breakdown & Visual Bar */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="w-full h-3 bg-orange-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-slate-800 transition-all"
            style={{ width: `${principalPct}%` }}
          />
        </div>

        <div className="grid grid-cols-3 gap-2 text-sm">
          <div>
            <p className="text-slate-500">Principal</p>
            <p className="font-bold text-slate-900">₹{fmt(P)}</p>
          </div>
          <div>
            <p className="text-slate-500">Total Interest</p>
            <p className="font-bold text-orange-600">₹{fmt(totalInterest)}</p>
          </div>
          <div className="text-right">
            <p className="text-slate-500">Total Payable</p>
            <p className="font-bold text-slate-900">₹{fmt(totalPayment)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}