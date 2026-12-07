"use client";

import React, { useState } from "react";

export function DiscountCalculator() {
  const [price, setPrice] = useState<string>("2499");
  const [discount, setDiscount] = useState<string>("25");
  const [extraDiscount, setExtraDiscount] = useState<string>("0");

  const orig = Math.max(0, parseFloat(price) || 0);
  const d1 = Math.min(100, Math.max(0, parseFloat(discount) || 0));
  const d2 = Math.min(100, Math.max(0, parseFloat(extraDiscount) || 0));

  const afterFirst = orig * (1 - d1 / 100);
  const finalPrice = afterFirst * (1 - d2 / 100);
  const totalSaved = orig - finalPrice;
  const effectivePct = orig > 0 ? (totalSaved / orig) * 100 : 0;

  const fmt = (val: number) =>
    val.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Original Price (₹)
          </label>
          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Discount (%)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Extra Off (% optional)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={extraDiscount}
            onChange={(e) => setExtraDiscount(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-2">
        {[10, 15, 20, 25, 30, 50, 70].map((pct) => (
          <button
            key={pct}
            type="button"
            onClick={() => setDiscount(String(pct))}
            className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-orange-100 text-slate-700 hover:text-orange-800 rounded-md transition"
          >
            {pct}% OFF
          </button>
        ))}
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
        <div className="flex justify-between text-sm text-slate-600">
          <span>You Save ({effectivePct.toFixed(1)}% total)</span>
          <span className="font-bold text-emerald-600">₹{fmt(totalSaved)}</span>
        </div>
        <div className="flex justify-between text-xl font-extrabold text-slate-900 pt-2 border-t border-slate-200">
          <span>Final Price</span>
          <span>₹{fmt(finalPrice)}</span>
        </div>
      </div>
    </div>
  );
}