import { ToolDefinition } from "@/types/tool";
import { pdfMergerTool } from "@/tools/pdf-merger";

export const TOOLS_REGISTRY: ToolDefinition[] = [
  pdfMergerTool,
  // Each new tool you build will be added right here
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug);
}