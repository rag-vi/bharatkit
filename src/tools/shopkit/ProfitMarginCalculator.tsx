"use client";

import React, { useState } from "react";

export function ProfitMarginCalculator() {
  const [costPrice, setCostPrice] = useState<string>("500");
  const [sellingPrice, setSellingPrice] = useState<string>("750");
  const [units, setUnits] = useState<string>("1");

  const cost = Math.max(0, parseFloat(costPrice) || 0);
  const sell = Math.max(0, parseFloat(sellingPrice) || 0);
  const qty = Math.max(1, parseInt(units, 10) || 1);

  const unitProfit = sell - cost;
  const totalProfit = unitProfit * qty;
  const totalRevenue = sell * qty;
  const marginPercent = sell > 0 ? (unitProfit / sell) * 100 : 0;
  const markupPercent = cost > 0 ? (unitProfit / cost) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Cost Price per Unit (₹)
          </label>
          <input
            type="number"
            min="0"
            value={costPrice}
            onChange={(e) => setCostPrice(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold border border-slate-300 rounded-lg focus:outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Selling Price per Unit (₹)
          </label>
          <input
            type="number"
            min="0"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold border border-slate-300 rounded-lg focus:outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Quantity (Units)
          </label>
          <input
            type="number"
            min="1"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold border border-slate-300 rounded-lg focus:outline-none focus:border-orange-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className={`rounded-xl p-5 border ${unitProfit >= 0 ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"}`}>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Gross Profit ({qty} {qty === 1 ? "unit" : "units"})
          </p>
          <p className={`text-2xl font-extrabold mt-1 ${unitProfit >= 0 ? "text-emerald-800" : "text-red-700"}`}>
            ₹{totalProfit.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-slate-600 mt-1">
            Revenue: ₹{totalRevenue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Profit Margin (%)
          </p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            {marginPercent.toFixed(2)}%
          </p>
          <p className="text-xs text-slate-500 mt-1">Profit ÷ Selling Price</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Markup (%)
          </p>
          <p className="text-2xl font-extrabold text-orange-600 mt-1">
            {markupPercent.toFixed(2)}%
          </p>
          <p className="text-xs text-slate-500 mt-1">Profit ÷ Cost Price</p>
        </div>
      </div>
    </div>
  );
}