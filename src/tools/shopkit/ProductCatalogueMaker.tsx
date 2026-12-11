"use client";

import React, { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Download, ImagePlus, Plus, Trash2 } from "lucide-react";

interface CatalogueItem {
  id: number;
  name: string;
  price: string;
  description: string;
  imageDataUrl?: string;
}

export function ProductCatalogueMaker() {
  const [shopName, setShopName] = useState("Jaipur Handloom & Crafts");
  const [contactInfo, setContactInfo] = useState("WhatsApp: +91 98765 43210 | Jaipur");
  const [products, setProducts] = useState<CatalogueItem[]>([
    {
      id: 1,
      name: "Cotton Block-Print Bedsheet",
      price: "1299",
      description: "King size pure cotton bedsheet with 2 pillow covers.",
    },
    {
      id: 2,
      name: "Handcrafted Brass Diya Set",
      price: "649",
      description: "Set of 4 traditional festive brass diyas.",
    },
  ]);
  const [generating, setGenerating] = useState(false);

  const addProduct = () => {
    setProducts([
      ...products,
      {
        id: Date.now(),
        name: `Product ${products.length + 1}`,
        price: "499",
        description: "Short product highlight or size details.",
      },
    ]);
  };

  const updateProduct = (id: number, field: keyof CatalogueItem, value: string) => {
    setProducts(products.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const handleImageUpload = (id: number, file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      // Normalize any image onto a small JPEG canvas so pdf-lib embeds it reliably
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 240;
        canvas.height = 240;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, 240, 240);
        const scale = Math.min(240 / img.width, 240 / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.drawImage(img, (240 - w) / 2, (240 - h) / 2, w, h);
        updateProduct(id, "imageDataUrl", canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const removeProduct = (id: number) => {
    if (products.length > 1) setProducts(products.filter((p) => p.id !== id));
  };

  const handleGeneratePdf = async () => {
    setGenerating(true);
    try {
      const pdfDoc = await PDFDocument.create();
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

      const dark = rgb(0.08, 0.11, 0.16);
      const muted = rgb(0.38, 0.42, 0.48);
      const accent = rgb(0.92, 0.35, 0.05);
      const cardBg = rgb(0.97, 0.98, 0.99);
      const borderCol = rgb(0.86, 0.89, 0.92);

      let page = pdfDoc.addPage([595.28, 841.89]);
      let y = 785;

      // Top Banner
      page.drawText((shopName || "Product Catalogue").slice(0, 42), {
        x: 42,
        y,
        size: 20,
        font: fontBold,
        color: dark,
      });
      y -= 18;
      page.drawText((contactInfo || "").slice(0, 75), {
        x: 42,
        y,
        size: 10,
        font: fontRegular,
        color: accent,
      });

      y -= 28;

      for (const item of products) {
        if (y < 130) {
          page = pdfDoc.addPage([595.28, 841.89]);
          y = 785;
        }

        const cardHeight = 92;
        page.drawRectangle({
          x: 42,
          y: y - cardHeight,
          width: 511,
          height: cardHeight,
          color: cardBg,
          borderColor: borderCol,
          borderWidth: 1,
        });

        let textX = 56;

        if (item.imageDataUrl) {
          const jpgBytes = await fetch(item.imageDataUrl).then((r) => r.arrayBuffer());
          const embeddedImg = await pdfDoc.embedJpg(jpgBytes);
          page.drawImage(embeddedImg, {
            x: 52,
            y: y - cardHeight + 10,
            width: 72,
            height: 72,
          });
          textX = 138;
        }

        page.drawText((item.name || "Untitled Product").slice(0, 44), {
          x: textX,
          y: y - 26,
          size: 13,
          font: fontBold,
          color: dark,
        });

        page.drawText(`INR ${item.price || "0"}`, {
          x: 460,
          y: y - 26,
          size: 12,
          font: fontBold,
          color: accent,
        });

        page.drawText((item.description || "").slice(0, 72), {
          x: textX,
          y: y - 48,
          size: 9.5,
          font: fontRegular,
          color: muted,
        });

        y -= cardHeight + 14;
      }

   const bytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(shopName || "catalogue").toLowerCase().replace(/\s+/g, "-")}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Shop / Brand Name</label>
          <input
            type="text"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            className="w-full px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">WhatsApp / Contact Line</label>
          <input
            type="text"
            value={contactInfo}
            onChange={(e) => setContactInfo(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-slate-800">Catalogue Items ({products.length})</p>
        <button
          type="button"
          onClick={addProduct}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      <div className="space-y-3">
        {products.map((item) => (
          <div key={item.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <input
                type="text"
                placeholder="Product Name"
                value={item.name}
                onChange={(e) => updateProduct(item.id, "name", e.target.value)}
                className="sm:col-span-6 px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="Price (₹)"
                value={item.price}
                onChange={(e) => updateProduct(item.id, "price", e.target.value)}
                className="sm:col-span-3 px-3 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg"
              />
              <div className="sm:col-span-3 flex items-center justify-end gap-2">
                <label className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 cursor-pointer hover:border-orange-500">
                  <ImagePlus className="w-3.5 h-3.5 text-orange-600" />
                  <span>{item.imageDataUrl ? "Change Photo" : "Add Photo"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => handleImageUpload(item.id, e.target.files?.[0] ?? null)}
                  />
                </label>
                {products.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeProduct(item.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600"
                    aria-label="Remove product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {item.imageDataUrl && (
                <img
                  src={item.imageDataUrl}
                  alt={item.name}
                  className="w-12 h-12 rounded object-cover border border-slate-300 bg-white shrink-0"
                />
              )}
              <input
                type="text"
                placeholder="Short description, sizes, or specs"
                value={item.description}
                onChange={(e) => updateProduct(item.id, "description", e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg"
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled={generating}
        onClick={handleGeneratePdf}
        className="w-full inline-flex items-center justify-center gap-2 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition"
      >
        <Download className="w-4 h-4" />
        <span>{generating ? "Building PDF Catalogue..." : "Download Shareable PDF Catalogue"}</span>
      </button>
    </div>
  );
}