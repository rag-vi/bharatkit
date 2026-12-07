import { ToolDefinition } from "@/types/tool";
import { mergePdfs } from "./processor";

export const pdfMergerTool: ToolDefinition = {
  id: "pdf-merger",
  slug: "pdf-merger",
  category: "formkit",
  executionMode: "browser",
  name: {
    en: "PDF Merger",
    hi: "PDF मर्जर (जोड़ें)",
  },
  description: {
    en: "Combine multiple PDF files into one single document in seconds—100% locally in your browser.",
    hi: "कई PDF फ़ाइलों को कुछ ही सेकंड में एक दस्तावेज़ में जोड़ें—आपके ब्राउज़र में 100% सुरक्षित।",
  },
  acceptedMimeTypes: ["application/pdf"],
  allowMultipleFiles: true,
  maxFileSizeMB: 50,
  execute: async (files) => mergePdfs(files),
};