"use client";

import React, { useState } from "react";

export function SplitBillCalculator() {
  const [billAmount, setBillAmount] = useState<string>("1800");
  const [tipPct, setTipPct] = useState<string>("5");
  const [people, setPeople] = useState<string>("4");

  const bill = Math.max(0, parseFloat(billAmount) || 0);
  const tip = Math.max(0, parseFloat(tipPct) || 0);
  const count = Math.max(1, Math.floor(parseFloat(people) || 1));

  const tipAmount = (bill * tip) / 100;
  const grandTotal = bill + tipAmount;
  const perPerson = grandTotal / count;

  const fmt = (val: number) =>
    val.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Total Bill Amount (₹)
          </label>
          <input
            type="number"
            min="0"
            value={billAmount}
            onChange={(e) => setBillAmount(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Tip / Service Charge (%)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={tipPct}
            onChange={(e) => setTipPct(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Number of People
          </label>
          <input
            type="number"
            min="1"
            max="100"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 text-center space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-orange-800">
          Each Person Pays ({count} {count === 1 ? "person" : "people"})
        </p>
        <p className="text-3xl font-extrabold text-slate-900">₹{fmt(perPerson)}</p>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2 text-sm">
        <div className="flex justify-between text-slate-600">
          <span>Base Bill</span>
          <span className="font-semibold text-slate-900">₹{fmt(bill)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Tip / Service ({tip}%)</span>
          <span className="font-medium text-slate-800">₹{fmt(tipAmount)}</span>
        </div>
        <div className="flex justify-between font-bold text-slate-900 pt-2 border-t border-slate-200">
          <span>Grand Total</span>
          <span>₹{fmt(grandTotal)}</span>
        </div>
      </div>
    </div>
  );
}