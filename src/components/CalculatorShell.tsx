"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { ToolDefinition } from "@/types/tool";

interface Props {
  tool: ToolDefinition;
  children: React.ReactNode;
}

export function CalculatorShell({ tool, children }: Props) {
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-orange-600 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Tools</span>
        </Link>

        {/* Header */}
        <div className="space-y-2">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-orange-100 text-orange-800 rounded-full">
            {tool.category}
          </span>
          <h1 className="text-3xl font-bold text-slate-900">{tool.name.en}</h1>
          <p className="text-slate-600">{tool.description.en}</p>
        </div>

        {/* Privacy Notice */}
        <div className="flex items-center gap-2 p-3 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg">
          <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-600" />
          <span>Instant calculation in your browser. Nothing is stored or sent to any server.</span>
        </div>

        {/* Calculator Body */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}