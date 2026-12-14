"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight, Wrench, Search, User as UserIcon, LogOut } from "lucide-react";
import { TOOLS_REGISTRY } from "@/config/registry";
import { KITS } from "@/config/kits";
import { ToolDefinition } from "@/types/tool";
import { useAuth } from "@/context/AuthContext";
import { AuthModal } from "@/components/AuthModal";

export default function HomePage() {
  const [selectedKit, setSelectedKit] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);

  const { user, loading, signOut } = useAuth();

  const query = searchQuery.trim().toLowerCase();

  const filteredTools = TOOLS_REGISTRY.filter((tool) => {
    const matchesKit = selectedKit === "all" || tool.category === selectedKit;
    const matchesSearch =
      !query ||
      tool.name.en.toLowerCase().includes(query) ||
      tool.description.en.toLowerCase().includes(query) ||
      tool.category.toLowerCase().includes(query);
    return matchesKit && matchesSearch;
  });

  const activeKits = KITS.map((kit) => ({
    ...kit,
    tools: filteredTools.filter((t) => t.category === kit.id),
  })).filter((kit) => kit.tools.length > 0);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-slate-900">
            <Wrench className="w-6 h-6 text-orange-600" />
            <span>BharatKit</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              100% Browser-Based
            </span>

            {!loading && (
              user ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full max-w-[160px] truncate">
                    {user.email}
                  </span>
                  <button
                    type="button"
                    onClick={signOut}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-red-600 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-red-200 bg-white transition"
                    title="Sign Out"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Sign Out</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-orange-600 bg-white hover:bg-orange-50 border border-slate-300 hover:border-orange-300 px-3.5 py-1.5 rounded-full transition"
                >
                  <UserIcon className="w-3.5 h-3.5 text-orange-600" />
                  <span>Sign In</span>
                </button>
              )
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-12 space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          Fast, Private Document &amp; Image Tools for India
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl">
          Merge PDFs, resize photos for exam portals, and convert files instantly—without uploading your sensitive documents to any server.
        </p>

        <div className="inline-flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2.5 rounded-lg">
          <ShieldCheck className="w-5 h-5 shrink-0" />
          <span>Zero server uploads. Everything runs locally on your device.</span>
        </div>

        {/* Search Bar & Kit Filter Pills */}
        <div className="pt-4 space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools (e.g., GST, PDF, EMI, Age)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedKit("all")}
              className={`px-4 py-1.5 text-sm font-semibold rounded-full transition ${
                selectedKit === "all"
                  ? "bg-slate-900 text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              All Tools ({TOOLS_REGISTRY.length})
            </button>

            {KITS.filter((k) => TOOLS_REGISTRY.some((t) => t.category === k.id)).map((kit) => {
              const count = TOOLS_REGISTRY.filter((t) => t.category === kit.id).length;
              return (
                <button
                  key={kit.id}
                  type="button"
                  onClick={() => setSelectedKit(kit.id)}
                  className={`px-4 py-1.5 text-sm font-semibold rounded-full transition ${
                    selectedKit === kit.id
                      ? "bg-orange-600 text-white"
                      : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {kit.shortLabel} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grouped Kit Sections */}
      <section className="max-w-5xl mx-auto px-6 pb-16 space-y-12">
        {activeKits.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            No tools matched &ldquo;{searchQuery}&rdquo;. Try a different keyword.
          </div>
        ) : (
          activeKits.map((kit) => (
            <div key={kit.id} className="space-y-4">
              <div className="border-b border-slate-200 pb-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-2xl font-bold text-slate-900">
                    {kit.sectionTitle} ({kit.tools.length})
                  </h2>
                  <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${kit.badgeColor}`}>
                    {kit.name}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-1">{kit.tagline}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {kit.tools.map((tool: ToolDefinition) => (
                  <Link
                    key={tool.id}
                    href={`/tools/${tool.slug}`}
                    className="group bg-white border border-slate-200 hover:border-orange-500 rounded-xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition">
                        {tool.name.en}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {tool.description.en}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-sm font-semibold text-orange-600">
                      <span>Open Tool</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))
        )}
      </section>

      {/* Optional Login / Signup Modal */}
      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </main>
  );
}