"use client";

import React, { useState } from "react";

const GST_SLABS = [0, 3, 5, 12, 18, 28];
const MAX_AMOUNT = 10_000_000_000; // ₹1,000 Crore cap (prevents JS float precision loss & layout overflow)

export function GstCalculator() {
  const [amount, setAmount] = useState<string>("1000");
  const [rate, setRate] = useState<string>("18");
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");
  const [taxType, setTaxType] = useState<"intra" | "inter">("intra");
  const [warning, setWarning] = useState<string | null>(null);

  // Sanitize amount input (prevents negative values, 'e' notation, and >1000 Cr overflow)
  const handleAmountChange = (raw: string) => {
    setWarning(null);
    if (raw === "") {
      setAmount("");
      return;
    }

    const cleaned = raw.replace(/[^0-9.]/g, "");
    // Prevent multiple decimal points
    const parts = cleaned.split(".");
    const normalized =
      parts.length > 2 ? `${parts[0]}.${parts.slice(1).join("")}` : cleaned;

    const parsed = parseFloat(normalized);
    if (!Number.isNaN(parsed) && parsed > MAX_AMOUNT) {
      setAmount(String(MAX_AMOUNT));
      setWarning("Maximum supported invoice amount is ₹1,000 Crore (10,00,00,00,000).");
      return;
    }

    setAmount(normalized);
  };

  // Sanitize custom GST rate (clamps between 0% and 100%, allows empty box while typing)
  const handleRateChange = (raw: string) => {
    if (raw === "") {
      setRate("");
      return;
    }

    const cleaned = raw.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    const normalized =
      parts.length > 2 ? `${parts[0]}.${parts.slice(1).join("")}` : cleaned;

    const parsed = parseFloat(normalized);
    if (!Number.isNaN(parsed) && parsed > 100) {
      setRate("100");
      return;
    }

    setRate(normalized);
  };

  const numAmount = Math.min(MAX_AMOUNT, Math.max(0, parseFloat(amount) || 0));
  const numRate = Math.min(100, Math.max(0, parseFloat(rate) || 0));

  // Round cleanly to 2 decimal places (paise) so Net + GST always equals Total
  const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

  let netAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (mode === "exclusive") {
    netAmount = round2(numAmount);
    gstAmount = round2((netAmount * numRate) / 100);
    totalAmount = round2(netAmount + gstAmount);
  } else {
    totalAmount = round2(numAmount);
    netAmount = round2(totalAmount / (1 + numRate / 100));
    gstAmount = round2(totalAmount - netAmount);
  }

  const cgst = round2(gstAmount / 2);
  const sgst = round2(gstAmount - cgst); // Ensures CGST + SGST always equals exact Total GST

  const fmt = (val: number) =>
    val.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const blockInvalidKeys = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (["e", "E", "+", "-"].includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Toggle (Add vs Remove GST) */}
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
          {mode === "exclusive"
            ? "Base Amount (₹)"
            : "Total GST-Inclusive Amount (₹)"}
        </label>
        <input
          type="text"
          inputMode="decimal"
          value={amount}
          onKeyDown={blockInvalidKeys}
          onChange={(e) => handleAmountChange(e.target.value)}
          placeholder="0"
          className="w-full px-4 py-2.5 text-lg font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        {warning && (
          <p className="text-xs text-amber-700 mt-1.5">{warning}</p>
        )}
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
              onClick={() => setRate(String(slab))}
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg border transition ${
                numRate === slab && rate !== ""
                  ? "bg-orange-600 text-white border-orange-600"
                  : "bg-white text-slate-700 border-slate-300 hover:border-orange-500"
              }`}
            >
              {slab}%
            </button>
          ))}
          <input
            type="text"
            inputMode="decimal"
            value={rate}
            onKeyDown={blockInvalidKeys}
            onChange={(e) => handleRateChange(e.target.value)}
            placeholder="Custom"
            aria-label="Custom GST Rate"
            className="w-24 px-3 py-2 text-sm font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <p className="text-xs text-slate-500 mt-1.5">
          Standard slabs: 0% (Exempt), 3% (Gold/Silver), 5% (Essentials), 12%, 18% (Standard), 28% (Luxury).
        </p>
      </div>

      {/* Tax Type Toggle (Intra-State vs Inter-State) */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-slate-600">Supply Type:</span>
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
          <button
            type="button"
            onClick={() => setTaxType("intra")}
            className={`px-3 py-1 font-semibold rounded-md transition ${
              taxType === "intra"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Intra-State (CGST + SGST)
          </button>
          <button
            type="button"
            onClick={() => setTaxType("inter")}
            className={`px-3 py-1 font-semibold rounded-md transition ${
              taxType === "inter"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Inter-State (IGST)
          </button>
        </div>
      </div>

      {/* Results Breakdown (Overflow-proof layout) */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 overflow-hidden">
        <div className="flex items-baseline justify-between gap-4 text-sm text-slate-600">
          <span className="shrink-0">Net Amount (Pre-Tax)</span>
          <span className="font-semibold text-slate-900 text-right break-all">
            ₹{fmt(netAmount)}
          </span>
        </div>

        {taxType === "intra" ? (
          <>
            <div className="flex items-baseline justify-between gap-4 text-sm text-slate-600">
              <span className="shrink-0">CGST ({round2(numRate / 2)}%)</span>
              <span className="font-medium text-slate-800 text-right break-all">
                ₹{fmt(cgst)}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-4 text-sm text-slate-600">
              <span className="shrink-0">SGST ({round2(numRate / 2)}%)</span>
              <span className="font-medium text-slate-800 text-right break-all">
                ₹{fmt(sgst)}
              </span>
            </div>
          </>
        ) : (
          <div className="flex items-baseline justify-between gap-4 text-sm text-slate-600">
            <span className="shrink-0">IGST ({numRate}%)</span>
            <span className="font-medium text-slate-800 text-right break-all">
              ₹{fmt(gstAmount)}
            </span>
          </div>
        )}

        <div className="flex items-baseline justify-between gap-4 text-sm text-slate-600 pt-2 border-t border-slate-200">
          <span className="shrink-0">Total GST ({numRate}%)</span>
          <span className="font-semibold text-orange-600 text-right break-all">
            ₹{fmt(gstAmount)}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-4 text-lg font-bold text-slate-900 pt-2 border-t border-slate-200">
          <span className="shrink-0">Final Total</span>
          <span className="text-right break-all">₹{fmt(totalAmount)}</span>
        </div>
      </div>
    </div>
  );
}