import { notFound } from "next/navigation";
import { TOOLS_REGISTRY, getToolBySlug } from "@/config/registry";
import ToolWorkspace from "@/components/tool-shell/ToolWorkspace";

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

  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <ToolWorkspace slug={tool.slug} locale="en" />
    </main>
  );
}