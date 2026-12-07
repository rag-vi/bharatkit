import { ToolDefinition } from "@/types/tool";
import { pdfMergerTool } from "@/tools/pdf-merger";
import { GstCalculator } from "@/tools/calckit/GstCalculator";
import { EmiCalculator } from "@/tools/calckit/EmiCalculator";
import { DiscountCalculator } from "@/tools/calckit/DiscountCalculator";
import { PercentageCalculator } from "@/tools/calckit/PercentageCalculator";

export const TOOLS_REGISTRY: ToolDefinition[] = [
  pdfMergerTool,
  {
    id: "gst-calculator",
    slug: "gst-calculator",
    category: "calckit",
    name: { en: "GST Calculator", hi: "जीएसटी कैलकुलेटर" },
    description: {
      en: "Calculate GST-inclusive and exclusive prices with CGST/SGST breakdown across 0%, 3%, 5%, 18%, and 40% slabs.",
      hi: "0%, 3%, 5%, 18% और 40% स्लैब के साथ जीएसटी जोड़ें या घटाएं।",
    },
    executionMode: "browser",
    component: GstCalculator,
  },
  {
    id: "emi-calculator",
    slug: "emi-calculator",
    category: "calckit",
    name: { en: "EMI Calculator", hi: "ईएमआई कैलकुलेटर" },
    description: {
      en: "Estimate monthly loan EMI, total interest payable, and principal-to-interest ratio instantly.",
      hi: "मासिक लोन ईएमआई और कुल ब्याज की तुरंत गणना करें।",
    },
    executionMode: "browser",
    component: EmiCalculator,
  },
  {
    id: "discount-calculator",
    slug: "discount-calculator",
    category: "calckit",
    name: { en: "Discount Calculator", hi: "डिस्काउंट कैलकुलेटर" },
    description: {
      en: "Find final sale price and total savings after single or stacked percentage discounts.",
      hi: "छूट के बाद अंतिम कीमत और कुल बचत की गणना करें।",
    },
    executionMode: "browser",
    component: DiscountCalculator,
  },
  {
    id: "percentage-calculator",
    slug: "percentage-calculator",
    category: "calckit",
    name: { en: "Percentage Calculator", hi: "प्रतिशत कैलकुलेटर" },
    description: {
      en: "Solve percentage of a number, marks percentage share, and percentage increase or decrease.",
      hi: "प्रतिशत, अंकों का प्रतिशत और प्रतिशत वृद्धि या कमी निकालें।",
    },
    executionMode: "browser",
    component: PercentageCalculator,
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug);
}