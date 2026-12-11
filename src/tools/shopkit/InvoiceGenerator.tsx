"use client";

import React, { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Download, Plus, Trash2 } from "lucide-react";

interface InvoiceRow {
  id: number;
  description: string;
  qty: number;
  price: number;
  gstPercent: number;
}

export function InvoiceGenerator() {
  const [businessName, setBusinessName] = useState("Sharma Enterprises");
  const [businessGstin, setBusinessGstin] = useState("08ABCDE1234F1Z5");
  const [businessAddress, setBusinessAddress] = useState("Jaipur, Rajasthan");

  const [clientName, setClientName] = useState("Verma Traders");
  const [clientAddress, setClientAddress] = useState("Delhi, India");

  const [invoiceNo, setInvoiceNo] = useState("INV-2026-001");
  const [invoiceDate, setInvoiceDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [notes, setNotes] = useState("Thank you for your business!");

  const [rows, setRows] = useState<InvoiceRow[]>([
    { id: 1, description: "Web Design & Setup", qty: 1, price: 5000, gstPercent: 18 },
  ]);
  const [generating, setGenerating] = useState(false);

  const addRow = () => {
    setRows([...rows, { id: Date.now(), description: "Service / Item", qty: 1, price: 1000, gstPercent: 18 }]);
  };

  const updateRow = (id: number, field: keyof InvoiceRow, value: string | number) => {
    setRows(rows.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const removeRow = (id: number) => {
    if (rows.length > 1) setRows(rows.filter((r) => r.id !== id));
  };

  const subtotal = rows.reduce((sum, r) => sum + Math.max(0, r.qty) * Math.max(0, r.price), 0);
  const totalTax = rows.reduce(
    (sum, r) => sum + (Math.max(0, r.qty) * Math.max(0, r.price) * r.gstPercent) / 100,
    0
  );
  const grandTotal = subtotal + totalTax;

  const handleDownloadPdf = async () => {
    setGenerating(true);
    try {
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([595.28, 841.89]); // A4
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

      const dark = rgb(0.08, 0.11, 0.16);
      const muted = rgb(0.38, 0.42, 0.48);
      const accent = rgb(0.92, 0.35, 0.05);

      let y = 785;

      // Header
      page.drawText("TAX INVOICE", { x: 45, y, size: 22, font: fontBold, color: accent });
      page.drawText(`Invoice #: ${invoiceNo}`, { x: 400, y: y + 4, size: 10, font: fontBold, color: dark });
      page.drawText(`Date: ${invoiceDate}`, { x: 400, y: y - 12, size: 10, font: fontRegular, color: muted });

      y -= 42;
      page.drawText("From:", { x: 45, y, size: 10, font: fontBold, color: muted });
      page.drawText("Bill To:", { x: 320, y, size: 10, font: fontBold, color: muted });

      y -= 16;
      page.drawText(businessName || "Business Name", { x: 45, y, size: 12, font: fontBold, color: dark });
      page.drawText(clientName || "Client Name", { x: 320, y, size: 12, font: fontBold, color: dark });

      y -= 15;
      if (businessGstin) {
        page.drawText(`GSTIN: ${businessGstin}`, { x: 45, y, size: 9.5, font: fontRegular, color: muted });
      }
      page.drawText(clientAddress || "", { x: 320, y, size: 9.5, font: fontRegular, color: muted });

      y -= 14;
      page.drawText(businessAddress || "", { x: 45, y, size: 9.5, font: fontRegular, color: muted });

      // Table Header
      y -= 38;
      page.drawRectangle({ x: 45, y: y - 6, width: 505, height: 22, color: rgb(0.95, 0.96, 0.97) });
      page.drawText("Description", { x: 52, y, size: 9.5, font: fontBold, color: dark });
      page.drawText("Qty", { x: 295, y, size: 9.5, font: fontBold, color: dark });
      page.drawText("Rate (INR)", { x: 345, y, size: 9.5, font: fontBold, color: dark });
      page.drawText("GST", { x: 425, y, size: 9.5, font: fontBold, color: dark });
      page.drawText("Amount (INR)", { x: 472, y, size: 9.5, font: fontBold, color: dark });

      y -= 24;
      rows.forEach((r) => {
        const lineBase = Math.max(0, r.qty) * Math.max(0, r.price);
        const lineAmt = lineBase + (lineBase * r.gstPercent) / 100;

        page.drawText(r.description.slice(0, 42), { x: 52, y, size: 9.5, font: fontRegular, color: dark });
        page.drawText(String(r.qty), { x: 295, y, size: 9.5, font: fontRegular, color: dark });
        page.drawText(r.price.toFixed(2), { x: 345, y, size: 9.5, font: fontRegular, color: dark });
        page.drawText(`${r.gstPercent}%`, { x: 425, y, size: 9.5, font: fontRegular, color: dark });
        page.drawText(lineAmt.toFixed(2), { x: 472, y, size: 9.5, font: fontBold, color: dark });

        y -= 20;
      });

      // Totals
      y -= 16;
      page.drawLine({ start: { x: 330, y: y + 10 }, end: { x: 550, y: y + 10 }, thickness: 1, color: rgb(0.85, 0.87, 0.9) });
      page.drawText("Subtotal:", { x: 345, y, size: 10, font: fontRegular, color: muted });
      page.drawText(`INR ${subtotal.toFixed(2)}`, { x: 465, y, size: 10, font: fontRegular, color: dark });

      y -= 18;
      page.drawText("Total GST:", { x: 345, y, size: 10, font: fontRegular, color: muted });
      page.drawText(`INR ${totalTax.toFixed(2)}`, { x: 465, y, size: 10, font: fontRegular, color: dark });

      y -= 22;
      page.drawText("Grand Total:", { x: 345, y, size: 12, font: fontBold, color: accent });
      page.drawText(`INR ${grandTotal.toFixed(2)}`, { x: 465, y, size: 12, font: fontBold, color: accent });

      if (notes) {
        y -= 45;
        page.drawText("Notes:", { x: 45, y, size: 9.5, font: fontBold, color: muted });
        page.drawText(notes.slice(0, 90), { x: 45, y: y - 14, size: 9.5, font: fontRegular, color: dark });
      }

      const bytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${invoiceNo || "invoice"}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Business & Client Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Your Business Details</p>
          <input
            type="text"
            placeholder="Business Name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="w-full px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            placeholder="GSTIN (Optional)"
            value={businessGstin}
            onChange={(e) => setBusinessGstin(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            placeholder="City, State"
            value={businessAddress}
            onChange={(e) => setBusinessAddress(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
          />
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Client & Invoice Info</p>
          <input
            type="text"
            placeholder="Client / Customer Name"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="w-full px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            placeholder="Client Address"
            value={clientAddress}
            onChange={(e) => setClientAddress(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Invoice #"
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
              className="w-full px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg"
            />
            <input
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Line Items */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-slate-800">Invoice Items</p>
          <button
            type="button"
            onClick={addRow}
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Item</span>
          </button>
        </div>

        {rows.map((r) => (
          <div key={r.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-slate-50 p-3 rounded-lg border border-slate-200">
            <input
              type="text"
              placeholder="Item / Service"
              value={r.description}
              onChange={(e) => updateRow(r.id, "description", e.target.value)}
              className="sm:col-span-5 px-3 py-1.5 text-sm bg-white border border-slate-300 rounded"
            />
            <input
              type="number"
              min="1"
              value={r.qty}
              onChange={(e) => updateRow(r.id, "qty", Number(e.target.value))}
              className="sm:col-span-2 px-3 py-1.5 text-sm font-semibold bg-white border border-slate-300 rounded"
            />
            <input
              type="number"
              min="0"
              value={r.price}
              onChange={(e) => updateRow(r.id, "price", Number(e.target.value))}
              className="sm:col-span-2 px-3 py-1.5 text-sm font-semibold bg-white border border-slate-300 rounded"
            />
            <select
              value={r.gstPercent}
              onChange={(e) => updateRow(r.id, "gstPercent", Number(e.target.value))}
              className="sm:col-span-2 px-2 py-1.5 text-sm font-semibold bg-white border border-slate-300 rounded"
            >
              {[0, 5, 12, 18, 28].map((g) => (
                <option key={g} value={g}>{g}% GST</option>
              ))}
            </select>
            <div className="sm:col-span-1 flex justify-end">
              {rows.length > 1 && (
                <button type="button" onClick={() => removeRow(r.id)} className="text-slate-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Invoice footer note (e.g., Payment terms or UPI ID)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
      />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-orange-50 border border-orange-200 p-4 rounded-xl">
        <div>
          <p className="text-xs font-semibold text-orange-800 uppercase">Invoice Total (incl. GST)</p>
          <p className="text-2xl font-extrabold text-slate-900">
            ₹{grandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        <button
          type="button"
          disabled={generating}
          onClick={handleDownloadPdf}
          className="inline-flex items-center gap-2 px-5 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition"
        >
          <Download className="w-4 h-4" />
          <span>{generating ? "Generating PDF..." : "Download PDF Invoice"}</span>
        </button>
      </div>
    </div>
  );
}