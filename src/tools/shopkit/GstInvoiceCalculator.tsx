"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface LineItem {
  id: number;
  name: string;
  qty: number;
  rate: number;
  gstRate: number;
}

export function GstInvoiceCalculator() {
  const [taxSupplyType, setTaxSupplyType] = useState<"intra" | "inter">("intra");
  const [items, setItems] = useState<LineItem[]>([
    { id: 1, name: "Product / Service Item 1", qty: 2, rate: 1000, gstRate: 18 },
  ]);

  const addItem = () => {
    setItems([
      ...items,
      { id: Date.now(), name: `Item ${items.length + 1}`, qty: 1, rate: 500, gstRate: 18 },
    ]);
  };

  const updateItem = (id: number, field: keyof LineItem, value: string | number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const removeItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  let subtotal = 0;
  let totalTax = 0;

  items.forEach((item) => {
    const taxable = Math.max(0, item.qty) * Math.max(0, item.rate);
    const tax = (taxable * item.gstRate) / 100;
    subtotal += taxable;
    totalTax += tax;
  });

  const grandTotal = subtotal + totalTax;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTaxSupplyType("intra")}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition ${
              taxSupplyType === "intra"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-300"
            }`}
          >
            Intra-State (CGST + SGST)
          </button>
          <button
            type="button"
            onClick={() => setTaxSupplyType("inter")}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition ${
              taxSupplyType === "inter"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-300"
            }`}
          >
            Inter-State (IGST)
          </button>
        </div>

        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold rounded-lg transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Line Item</span>
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const lineTaxable = Math.max(0, item.qty) * Math.max(0, item.rate);
          const lineTotal = lineTaxable + (lineTaxable * item.gstRate) / 100;

          return (
            <div
              key={item.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center bg-slate-50 p-3.5 rounded-xl border border-slate-200"
            >
              <input
                type="text"
                placeholder="Item description"
                value={item.name}
                onChange={(e) => updateItem(item.id, "name", e.target.value)}
                className="sm:col-span-4 px-3 py-2 text-sm font-medium bg-white border border-slate-300 rounded-lg"
              />
              <input
                type="number"
                min="1"
                placeholder="Qty"
                value={item.qty}
                onChange={(e) => updateItem(item.id, "qty", Number(e.target.value))}
                className="sm:col-span-2 px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg"
              />
              <input
                type="number"
                min="0"
                placeholder="Rate (₹)"
                value={item.rate}
                onChange={(e) => updateItem(item.id, "rate", Number(e.target.value))}
                className="sm:col-span-2 px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg"
              />
              <select
                value={item.gstRate}
                onChange={(e) => updateItem(item.id, "gstRate", Number(e.target.value))}
                className="sm:col-span-2 px-2.5 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg"
              >
                {[0, 5, 12, 18, 28].map((slab) => (
                  <option key={slab} value={slab}>{slab}% GST</option>
                ))}
              </select>
              <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2">
                <span className="text-sm font-bold text-slate-900">
                  ₹{lineTotal.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                </span>
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 text-white rounded-xl p-5 space-y-2">
        <div className="flex justify-between text-sm text-slate-300">
          <span>Taxable Subtotal</span>
          <span>₹{subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>

        {taxSupplyType === "intra" ? (
          <>
            <div className="flex justify-between text-sm text-slate-300">
              <span>CGST</span>
              <span>₹{(totalTax / 2).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-300">
              <span>SGST</span>
              <span>₹{(totalTax / 2).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </>
        ) : (
          <div className="flex justify-between text-sm text-slate-300">
            <span>IGST</span>
            <span>₹{totalTax.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
        )}

        <div className="border-t border-slate-700 pt-2.5 flex justify-between text-lg font-extrabold text-orange-400">
          <span>Grand Total</span>
          <span>₹{grandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        For estimation and billing arithmetic only; verify applicable HSN/SAC slabs and filing rules with a qualified tax professional.
      </p>
    </div>
  );
}