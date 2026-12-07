import { notFound } from "next/navigation";
import { TOOLS_REGISTRY, getToolBySlug } from "@/config/registry";
import ToolWorkspace from "@/components/tool-shell/ToolWorkspace";
import { CalculatorShell } from "@/components/CalculatorShell";

export function generateStaticParams() {
  return TOOLS_REGISTRY.map((tool) => ({
    slug: tool.slug,
  }));
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  if (tool.component) {
    const CalculatorComponent = tool.component;
    return (
      <CalculatorShell tool={tool}>
        <CalculatorComponent />
      </CalculatorShell>
    );
  }

return <ToolWorkspace slug={tool.slug} />;
}