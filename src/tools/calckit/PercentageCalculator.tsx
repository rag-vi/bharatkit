"use client";

import React, { useState } from "react";

export function PercentageCalculator() {
  // Mode 1: What is X% of Y?
  const [pct1, setPct1] = useState("15");
  const [val1, setVal1] = useState("2000");

  // Mode 2: X is what % of Y?
  const [part2, setPart2] = useState("420");
  const [total2, setTotal2] = useState("500");

  // Mode 3: % change from X to Y
  const [from3, setFrom3] = useState("800");
  const [to3, setTo3] = useState("1000");

  const res1 = ((parseFloat(pct1) || 0) / 100) * (parseFloat(val1) || 0);
  const res2 =
    (parseFloat(total2) || 0) !== 0
      ? ((parseFloat(part2) || 0) / (parseFloat(total2) || 0)) * 100
      : 0;
  const f3 = parseFloat(from3) || 0;
  const t3 = parseFloat(to3) || 0;
  const res3 = f3 !== 0 ? ((t3 - f3) / Math.abs(f3)) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Card 1 */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          1. Percentage of a Number
        </p>
        <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-800">
          <span>What is</span>
          <input
            type="number"
            value={pct1}
            onChange={(e) => setPct1(e.target.value)}
            className="w-24 px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-semibold"
          />
          <span>% of</span>
          <input
            type="number"
            value={val1}
            onChange={(e) => setVal1(e.target.value)}
            className="w-28 px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-semibold"
          />
          <span>?</span>
          <span className="ml-auto text-lg font-bold text-orange-600">
            {res1.toLocaleString("en-IN", { maximumFractionDigits: 4 })}
          </span>
        </div>
      </div>

      {/* Card 2 */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          2. Find Percentage Share (Marks / Ratio)
        </p>
        <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-800">
          <input
            type="number"
            value={part2}
            onChange={(e) => setPart2(e.target.value)}
            className="w-24 px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-semibold"
          />
          <span>is what % of</span>
          <input
            type="number"
            value={total2}
            onChange={(e) => setTotal2(e.target.value)}
            className="w-28 px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-semibold"
          />
          <span>?</span>
          <span className="ml-auto text-lg font-bold text-orange-600">
            {res2.toFixed(2)}%
          </span>
        </div>
      </div>

      {/* Card 3 */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          3. Percentage Increase / Decrease
        </p>
        <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-800">
          <span>From</span>
          <input
            type="number"
            value={from3}
            onChange={(e) => setFrom3(e.target.value)}
            className="w-24 px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-semibold"
          />
          <span>to</span>
          <input
            type="number"
            value={to3}
            onChange={(e) => setTo3(e.target.value)}
            className="w-28 px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-semibold"
          />
          <span
            className={`ml-auto text-lg font-bold ${
              res3 >= 0 ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {res3 >= 0 ? `+${res3.toFixed(2)}%` : `${res3.toFixed(2)}%`}
          </span>
        </div>
      </div>
    </div>
  );
}