import Link from "next/link";
import { ShieldCheck, ArrowRight, Wrench } from "lucide-react";
import { TOOLS_REGISTRY } from "@/config/registry";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-slate-900">
            <Wrench className="w-6 h-6 text-orange-600" />
            <span>BharatKit</span>
          </div>
          <span className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            100% Browser-Based
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-12 space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          Fast, Private Document & Image Tools for India
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl">
          Merge PDFs, resize photos for exam portals, and convert files instantly—without uploading your sensitive documents to any server.
        </p>
        <div className="inline-flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-lg">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Zero server uploads. Everything runs locally on your device.</span>
        </div>
      </section>

      {/* Dynamic Tool Grid */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
          Available Tools ({TOOLS_REGISTRY.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOOLS_REGISTRY.map((tool) => (
            <Link
              key={tool.id}
              href={`/tools/${tool.slug}`}
              className="group bg-white border border-slate-200 hover:border-orange-500 rounded-xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 text-xs font-semibold uppercase bg-orange-100 text-orange-800 rounded-full">
                  {tool.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition">
                  {tool.name.en}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-2">
                  {tool.description.en}
                </p>
              </div>

              <div className="flex items-center text-sm font-semibold text-orange-600">
                <span>Open Tool</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}