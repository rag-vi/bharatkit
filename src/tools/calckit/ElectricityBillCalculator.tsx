"use client";

import React, { useState } from "react";

export function ElectricityBillCalculator() {
  const [units, setUnits] = useState<string>("280");
  const [slab1Rate, setSlab1Rate] = useState<string>("4.75"); // 0-100 units
  const [slab2Rate, setSlab2Rate] = useState<string>("6.50"); // 101-300 units
  const [slab3Rate, setSlab3Rate] = useState<string>("7.85"); // 300+ units
  const [fixedCharge, setFixedCharge] = useState<string>("150");
  const [dutyPct, setDutyPct] = useState<string>("10");

  const u = Math.max(0, parseFloat(units) || 0);
  const r1 = Math.max(0, parseFloat(slab1Rate) || 0);
  const r2 = Math.max(0, parseFloat(slab2Rate) || 0);
  const r3 = Math.max(0, parseFloat(slab3Rate) || 0);
  const fixed = Math.max(0, parseFloat(fixedCharge) || 0);
  const duty = Math.max(0, parseFloat(dutyPct) || 0);

  const u1 = Math.min(100, u);
  const u2 = Math.min(200, Math.max(0, u - 100));
  const u3 = Math.max(0, u - 300);

  const energyCharge = u1 * r1 + u2 * r2 + u3 * r3;
  const subTotal = energyCharge + fixed;
  const taxAmount = (subTotal * duty) / 100;
  const totalBill = subTotal + taxAmount;

  const fmt = (val: number) =>
    val.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Units Consumed (kWh)
          </label>
          <input
            type="number"
            min="0"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Fixed Meter Charge (₹)
          </label>
          <input
            type="number"
            min="0"
            value={fixedCharge}
            onChange={(e) => setFixedCharge(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Electricity Duty / Tax (%)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={dutyPct}
            onChange={(e) => setDutyPct(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* Customizable Slab Rates */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            0–100 Units (₹/unit)
          </label>
          <input
            type="number"
            step="0.05"
            value={slab1Rate}
            onChange={(e) => setSlab1Rate(e.target.value)}
            className="w-full px-3 py-2 text-sm font-semibold border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            101–300 Units (₹/unit)
          </label>
          <input
            type="number"
            step="0.05"
            value={slab2Rate}
            onChange={(e) => setSlab2Rate(e.target.value)}
            className="w-full px-3 py-2 text-sm font-semibold border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            300+ Units (₹/unit)
          </label>
          <input
            type="number"
            step="0.05"
            value={slab3Rate}
            onChange={(e) => setSlab3Rate(e.target.value)}
            className="w-full px-3 py-2 text-sm font-semibold border border-slate-300 rounded-lg"
          />
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2.5 text-sm">
        <div className="flex justify-between text-slate-600">
          <span>Energy Charges ({u} units)</span>
          <span className="font-semibold text-slate-900">₹{fmt(energyCharge)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Fixed Charges</span>
          <span className="font-medium text-slate-800">₹{fmt(fixed)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Duty & Surcharge ({duty}%)</span>
          <span className="font-medium text-slate-800">₹{fmt(taxAmount)}</span>
        </div>
        <div className="flex justify-between text-xl font-extrabold text-slate-900 pt-2 border-t border-slate-200">
          <span>Estimated Total Bill</span>
          <span className="text-orange-600">₹{fmt(totalBill)}</span>
        </div>
      </div>
    </div>
  );
}