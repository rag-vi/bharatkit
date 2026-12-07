import { ToolDefinition } from "@/types/tool";
import { pdfMergerTool } from "@/tools/pdf-merger";
import { GstCalculator } from "@/tools/calckit/GstCalculator";
import { EmiCalculator } from "@/tools/calckit/EmiCalculator";
import { DiscountCalculator } from "@/tools/calckit/DiscountCalculator";
import { PercentageCalculator } from "@/tools/calckit/PercentageCalculator";
import { SalaryCalculator } from "@/tools/calckit/SalaryCalculator";
import { AgeCalculator } from "@/tools/calckit/AgeCalculator";
import { ElectricityBillCalculator } from "@/tools/calckit/ElectricityBillCalculator";
import { SplitBillCalculator } from "@/tools/calckit/SplitBillCalculator";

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
  {
    id: "salary-in-hand-estimator",
    slug: "salary-in-hand-estimator",
    category: "calckit",
    name: { en: "Salary In-Hand Estimator", hi: "इन-हैंड सैलरी कैलकुलेटर" },
    description: {
      en: "Estimate monthly take-home pay from annual CTC after EPF, Professional Tax, and New Regime income tax.",
      hi: "वार्षिक CTC से पीएफ और टैक्स कटौती के बाद मासिक इन-हैंड सैलरी जानें।",
    },
    executionMode: "browser",
    component: SalaryCalculator,
  },
  {
    id: "age-calculator",
    slug: "age-calculator",
    category: "calckit",
    name: { en: "Age Calculator", hi: "आयु कैलकुलेटर" },
    description: {
      en: "Calculate exact age in years, months, and days for exam cutoffs, applications, and birthday countdowns.",
      hi: "परीक्षा कटऑफ और आवेदनों के लिए वर्ष, महीने और दिनों में सटीक आयु निकालें।",
    },
    executionMode: "browser",
    component: AgeCalculator,
  },
  {
    id: "electricity-bill-estimator",
    slug: "electricity-bill-estimator",
    category: "calckit",
    name: { en: "Electricity Bill Estimator", hi: "बिजली बिल कैलकुलेटर" },
    description: {
      en: "Estimate monthly electricity charges using custom unit tariff slabs, fixed meter fees, and duty.",
      hi: "यूनिट स्लैब दरों और फिक्स्ड चार्ज के साथ अनुमानित बिजली बिल निकालें।",
    },
    executionMode: "browser",
    component: ElectricityBillCalculator,
  },
  {
    id: "split-bill-calculator",
    slug: "split-bill-calculator",
    category: "calckit",
    name: { en: "Split Bill Calculator", hi: "बिल स्प्लिट कैलकुलेटर" },
    description: {
      en: "Split restaurant, rent, or group trip expenses equally with optional tip or service charge.",
      hi: "टिप या सर्विस चार्ज के साथ दोस्तों के बीच बिल बराबर बांटें।",
    },
    executionMode: "browser",
    component: SplitBillCalculator,
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug);
}