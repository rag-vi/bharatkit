"use client";

import React, { useState } from "react";

const GST_SLABS = [0, 3, 5, 18, 40];

export function GstCalculator() {
  const [amount, setAmount] = useState<string>("1000");
  const [rate, setRate] = useState<number>(18);
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");

  const numAmount = Math.max(0, parseFloat(amount) || 0);
  const numRate = Math.max(0, rate || 0);

  let netAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (mode === "exclusive") {
    netAmount = numAmount;
    gstAmount = (numAmount * numRate) / 100;
    totalAmount = netAmount + gstAmount;
  } else {
    totalAmount = numAmount;
    netAmount = numAmount / (1 + numRate / 100);
    gstAmount = totalAmount - netAmount;
  }

  const halfGst = gstAmount / 2;

  const fmt = (val: number) =>
    val.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="space-y-6">
      {/* Mode Toggle */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
        <button
          type="button"
          onClick={() => setMode("exclusive")}
          className={`py-2 text-sm font-semibold rounded-md transition ${
            mode === "exclusive"
              ? "bg-white text-orange-600 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Add GST (+ Tax)
        </button>
        <button
          type="button"
          onClick={() => setMode("inclusive")}
          className={`py-2 text-sm font-semibold rounded-md transition ${
            mode === "inclusive"
              ? "bg-white text-orange-600 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Remove GST (- Tax)
        </button>
      </div>

      {/* Amount Input */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {mode === "exclusive" ? "Base Amount (₹)" : "Total GST-Inclusive Amount (₹)"}
        </label>
        <input
          type="number"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          className="w-full px-4 py-2.5 text-lg font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      {/* Slab Selector */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          GST Rate (%)
        </label>
        <div className="flex flex-wrap gap-2">
          {GST_SLABS.map((slab) => (
            <button
              key={slab}
              type="button"
              onClick={() => setRate(slab)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg border transition ${
                rate === slab
                  ? "bg-orange-600 text-white border-orange-600"
                  : "bg-white text-slate-700 border-slate-300 hover:border-orange-500"
              }`}
            >
              {slab}%
            </button>
          ))}
          <input
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(parseFloat(e.target.value) || 0)}
            aria-label="Custom GST Rate"
            className="w-24 px-3 py-2 text-sm font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <p className="text-xs text-slate-500 mt-1.5">
          Standard slabs: 0% (Exempt), 3% (Gold/Silver), 5% (Essentials), 18% (Standard), 40% (Luxury/Sin).
        </p>
      </div>

      {/* Results Breakdown */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
        <div className="flex justify-between text-sm text-slate-600">
          <span>Net Amount (Pre-Tax)</span>
          <span className="font-semibold text-slate-900">₹{fmt(netAmount)}</span>
        </div>
        <div className="flex justify-between text-sm text-slate-600">
          <span>CGST ({numRate / 2}%)</span>
          <span className="font-medium text-slate-800">₹{fmt(halfGst)}</span>
        </div>
        <div className="flex justify-between text-sm text-slate-600">
          <span>SGST ({numRate / 2}%)</span>
          <span className="font-medium text-slate-800">₹{fmt(halfGst)}</span>
        </div>
        <div className="flex justify-between text-sm text-slate-600 pt-2 border-t border-slate-200">
          <span>Total GST ({numRate}%)</span>
          <span className="font-semibold text-orange-600">₹{fmt(gstAmount)}</span>
        </div>
        <div className="flex justify-between text-lg font-bold text-slate-900 pt-2 border-t border-slate-200">
          <span>Final Total</span>
          <span>₹{fmt(totalAmount)}</span>
        </div>
      </div>
    </div>
  );
}