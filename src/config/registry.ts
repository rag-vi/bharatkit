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
import { ProfitMarginCalculator } from "@/tools/shopkit/ProfitMarginCalculator";
import { GstInvoiceCalculator } from "@/tools/shopkit/GstInvoiceCalculator";
import { InvoiceGenerator } from "@/tools/shopkit/InvoiceGenerator";
import { BusinessQrGenerator } from "@/tools/shopkit/BusinessQrGenerator";
import { ProductCatalogueMaker } from "@/tools/shopkit/ProductCatalogueMaker";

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
  {
    id: "profit-margin-calculator",
    slug: "profit-margin-calculator",
    category: "shopkit",
    name: { en: "Profit Margin Calculator", hi: "प्रॉफिट मार्जिन कैलकुलेटर" },
    description: {
      en: "Calculate gross profit, profit margin percentage, and markup percentage from cost and selling price.",
      hi: "लागत और बिक्री मूल्य से कुल लाभ, प्रॉफिट मार्जिन और मार्कअप प्रतिशत की गणना करें।",
    },
    executionMode: "browser",
    component: ProfitMarginCalculator,
  },
  {
    id: "gst-invoice-calculator",
    slug: "gst-invoice-calculator",
    category: "shopkit",
    name: { en: "GST Invoice Calculator", hi: "GST इनवॉइस कैलकुलेटर" },
    description: {
      en: "Calculate multi-item billing totals with per-item GST slabs and CGST/SGST or IGST breakdowns.",
      hi: "विभिन्न GST स्लैब और CGST/SGST या IGST विभाजन के साथ मल्टी-आइटम बिल की गणना करें।",
    },
    executionMode: "browser",
    component: GstInvoiceCalculator,
  },
  {
    id: "invoice-generator",
    slug: "invoice-generator",
    category: "shopkit",
    name: { en: "Invoice Generator", hi: "इनवॉइस जनरेटर" },
    description: {
      en: "Create and download clean A4 PDF tax invoices with customizable business details and GST items locally.",
      hi: "अपने व्यवसाय विवरण और GST आइटम के साथ A4 PDF इनवॉइस बनाएं और डाउनलोड करें।",
    },
    executionMode: "browser",
    component: InvoiceGenerator,
  },
  {
    id: "business-qr-generator",
    slug: "business-qr-generator",
    category: "shopkit",
    name: { en: "Business QR Generator", hi: "बिज़नेस QR जनरेटर" },
    description: {
      en: "Generate and verify downloadable PNG QR codes for website links, UPI payments, and WhatsApp chats.",
      hi: "वेबसाइट लिंक, UPI पेमेंट और व्हाट्सएप चैट के लिए डाउनलोड करने योग्य PNG QR कोड बनाएं।",
    },
    executionMode: "browser",
    component: BusinessQrGenerator,
  },
  {
    id: "product-catalogue-maker",
    slug: "product-catalogue-maker",
    category: "shopkit",
    name: { en: "Product Catalogue Maker", hi: "प्रोडक्ट कैटलॉग मेकर" },
    description: {
      en: "Create and download a shareable A4 PDF product catalogue with photos, prices, and shop details.",
      hi: "फ़ोटो, कीमतों और दुकान के विवरण के साथ शेयर करने योग्य A4 PDF प्रोडक्ट कैटलॉग बनाएं।",
    },
    executionMode: "browser",
    component: ProductCatalogueMaker,
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug);
}