"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, ExternalLink, AlertTriangle, CheckCircle2 } from "lucide-react";

type QrPreset = "website" | "upi" | "whatsapp";

export function BusinessQrGenerator() {
  const [preset, setPreset] = useState<QrPreset>("website");
  const [urlInput, setUrlInput] = useState<string>("https://qubbo.co");
  const [upiId, setUpiId] = useState<string>("shop@upi");
  const [upiName, setUpiName] = useState<string>("My Shop");
  const [waPhone, setWaPhone] = useState<string>("919876543210");
  const [waMessage, setWaMessage] = useState<string>("Hi! I would like to see your catalogue.");

  const [label, setLabel] = useState<string>("Scan to Visit");
  const [fgColor, setFgColor] = useState<string>("#0f172a");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [error, setError] = useState<string>("");

  const getPayload = (): string => {
    if (preset === "upi") {
      const pa = encodeURIComponent(upiId.trim());
      const pn = encodeURIComponent(upiName.trim() || "Merchant");
      return `upi://pay?pa=${pa}&pn=${pn}&cu=INR`;
    }
    if (preset === "whatsapp") {
      const digits = waPhone.replace(/\D/g, "");
      const text = encodeURIComponent(waMessage.trim());
      return `https://wa.me/${digits}${text ? `?text=${text}` : ""}`;
    }
    return urlInput.trim();
  };

  const payload = getPayload();

  const isValidDestination = (() => {
    if (!payload) return false;
    if (preset === "upi") return upiId.includes("@") && upiId.trim().length >= 5;
    if (preset === "whatsapp") return waPhone.replace(/\D/g, "").length >= 10;
    try {
      const parsed = new URL(payload);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  })();

  useEffect(() => {
    let active = true;
    if (!payload) {
      setQrDataUrl("");
      return;
    }

    QRCode.toDataURL(payload, {
      width: 512,
      margin: 2,
      color: {
        dark: fgColor,
        light: "#ffffff",
      },
      errorCorrectionLevel: "M",
    })
      .then((dataUrl) => {
        if (active) {
          setQrDataUrl(dataUrl);
          setError("");
        }
      })
      .catch(() => {
        if (active) setError("Could not encode QR payload.");
      });

    return () => {
      active = false;
    };
  }, [payload, fgColor]);

  const handleDownloadCard = () => {
    if (!qrDataUrl) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const hasLabel = label.trim().length > 0;
      canvas.width = 600;
      canvas.height = hasLabel ? 680 : 600;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(img, 44, 36, 512, 512);

      if (hasLabel) {
        ctx.fillStyle = fgColor;
        ctx.font = "bold 28px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(label.trim().slice(0, 32), 300, 615);
      }

      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `business-qr-${preset}.png`;
      link.click();
    };
    img.src = qrDataUrl;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "website", title: "Website / Review Link" },
          { id: "upi", title: "UPI Payment QR" },
          { id: "whatsapp", title: "WhatsApp Chat Link" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setPreset(tab.id as QrPreset)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition ${
              preset === tab.id
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-300"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 space-y-4">
          {preset === "website" && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Destination URL (include https://)
              </label>
              <input
                type="url"
                placeholder="https://yourbusiness.in"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-medium border border-slate-300 rounded-lg"
              />
            </div>
          )}

          {preset === "upi" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">UPI ID (VPA)</label>
                <input
                  type="text"
                  placeholder="merchant@okicici"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Payee / Shop Name</label>
                <input
                  type="text"
                  placeholder="Sharma Stores"
                  value={upiName}
                  onChange={(e) => setUpiName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-medium border border-slate-300 rounded-lg"
                />
              </div>
            </div>
          )}

          {preset === "whatsapp" && (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  WhatsApp Number (with country code, e.g. 91)
                </label>
                <input
                  type="text"
                  placeholder="919876543210"
                  value={waPhone}
                  onChange={(e) => setWaPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Pre-filled Customer Message
                </label>
                <input
                  type="text"
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Caption Below QR (Optional)
              </label>
              <input
                type="text"
                maxLength={32}
                placeholder="Scan to Pay / View Menu"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">QR Color</label>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-full h-10 p-1 border border-slate-300 rounded-lg bg-white cursor-pointer"
              />
            </div>
          </div>

          {/* Destination Verification Box */}
          <div
            className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
              isValidDestination
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-amber-50 border-amber-200 text-amber-900"
            }`}
          >
            <div className="flex items-center justify-between font-bold">
              <span className="inline-flex items-center gap-1.5">
                {isValidDestination ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Destination Verified</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Check Destination Format</span>
                  </>
                )}
              </span>
              {preset !== "upi" && isValidDestination && (
                <a
                  href={payload}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline font-semibold"
                >
                  <span>Test Link</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <p className="font-mono break-all text-[11px] opacity-85">{payload || "Enter details above"}</p>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col items-center bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
          {error ? (
            <p className="text-xs text-red-600">{error}</p>
          ) : qrDataUrl ? (
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center">
              <img src={qrDataUrl} alt="Generated Business QR" className="w-48 h-48 mx-auto" />
              {label.trim() && (
                <p className="text-sm font-bold mt-2" style={{ color: fgColor }}>
                  {label}
                </p>
              )}
            </div>
          ) : (
            <div className="w-48 h-48 flex items-center justify-center text-xs text-slate-400">
              Enter valid details
            </div>
          )}

          <button
            type="button"
            disabled={!qrDataUrl || !isValidDestination}
            onClick={handleDownloadCard}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 text-white text-sm font-semibold rounded-xl transition"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG QR</span>
          </button>
        </div>
      </div>
    </div>
  );
}