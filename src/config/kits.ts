import { ToolDefinition } from "@/types/tool";

export interface KitDefinition {
  id: ToolDefinition["category"];
  name: string;
  shortLabel: string;
  sectionTitle: string;
  tagline: string;
  badgeColor: string;
}

export const KITS: KitDefinition[] = [
  {
    id: "formkit",
    name: "FormKit",
    shortLabel: "FormKit (PDFs)",
    sectionTitle: "FormKit — PDF & Document Tools",
    tagline: "Merge, split, compress, and prepare PDFs & application documents",
    badgeColor: "bg-blue-100 text-blue-800",
  },
  {
    id: "calckit",
    name: "CalcKit",
    shortLabel: "CalcKit (Calculators)",
    sectionTitle: "CalcKit — Everyday Calculators",
    tagline: "Everyday Indian finance, GST, EMI, salary, and utility calculators",
    badgeColor: "bg-orange-100 text-orange-800",
  },
  {
    id: "imagekit",
    name: "ImageKit",
    shortLabel: "ImageKit (Photos)",
    sectionTitle: "ImageKit — Photo & Image Tools",
    tagline: "Resize exam photos, signatures, and convert image formats locally",
    badgeColor: "bg-purple-100 text-purple-800",
  },
  {
    id: "studentkit",
    name: "StudentKit",
    shortLabel: "StudentKit (Students)",
    sectionTitle: "StudentKit — Student & Career Tools",
    tagline: "CGPA converters, attendance trackers, and resume utilities",
    badgeColor: "bg-emerald-100 text-emerald-800",
  },
  {
    id: "shopkit",
    name: "ShopKit",
    shortLabel: "ShopKit (Business)",
    sectionTitle: "ShopKit — Small Business Utilities",
    tagline: "Create GST invoices, calculate profit margins, and generate business QR codes & catalogues",
    badgeColor: "bg-amber-100 text-amber-800",
  },
];