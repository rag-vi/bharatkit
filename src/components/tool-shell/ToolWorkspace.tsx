"use client";

import React, { useState } from "react";
import { Upload, FileText, Download, ShieldCheck, AlertCircle, Loader2, Trash2 } from "lucide-react";
import { ToolOutput } from "@/types/tool";
import { getToolBySlug } from "@/config/registry";

interface ToolWorkspaceProps {
  slug: string;
  locale?: "en" | "hi";
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

export default function ToolWorkspace({ slug, locale = "en" }: ToolWorkspaceProps) {
  const tool = getToolBySlug(slug)!;
  const maxFileSizeMB = tool.maxFileSizeMB ?? 50;
  const acceptedMimeTypes = tool.acceptedMimeTypes ?? [];

  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ToolOutput | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setResult(null);
    if (!e.target.files) return;

    const selected = Array.from(e.target.files);
    const maxBytes = maxFileSizeMB * 1024 * 1024;

    for (const file of selected) {
      if (acceptedMimeTypes.length > 0 && !acceptedMimeTypes.includes(file.type)) {
        setError(`Unsupported file type: ${file.name}`);
        return;
      }
      if (file.size > maxBytes) {
        setError(`${file.name} exceeds the ${maxFileSizeMB}MB limit.`);
        return;
      }
    }

    setFiles((prev) => (tool.allowMultipleFiles ? [...prev, ...selected] : selected));
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setResult(null);
  };

  const handleProcess = async () => {
    if (!tool.execute) return;
    setError(null);
    setIsProcessing(true);
    try {
      const output = await tool.execute(files);
      setResult(output);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Processing failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const url = URL.createObjectURL(result.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = result.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-orange-100 text-orange-800 rounded-full">
          {tool.category}
        </span>
        <h1 className="text-3xl font-bold text-slate-900">{tool.name[locale]}</h1>
        <p className="text-slate-600">{tool.description[locale]}</p>
      </div>

      {/* Privacy Badge */}
      <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2.5 rounded-lg">
        <ShieldCheck className="w-5 h-5 shrink-0" />
        <span>Processed 100% locally on your device. Your files never leave your browser.</span>
      </div>

      {/* File Upload Area */}
      <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-xl p-8 cursor-pointer bg-slate-50 transition">
        <Upload className="w-10 h-10 text-slate-400 mb-3" />
        <span className="font-medium text-slate-700">
          Click to select {tool.allowMultipleFiles ? "files" : "a file"}
        </span>
        <span className="text-xs text-slate-500 mt-1">
          Max size: {maxFileSizeMB}MB
        </span>
        <input
          type="file"
          className="hidden"
          accept={acceptedMimeTypes.join(",")}
          multiple={tool.allowMultipleFiles}
          onChange={handleFileChange}
        />
      </label>

      {/* Selected Files List */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, idx) => (
            <div key={`${file.name}-${idx}`} className="flex items-center justify-between p-3 bg-white border rounded-lg">
              <div className="flex items-center gap-2 truncate">
                <FileText className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="text-sm text-slate-800 truncate">{file.name}</span>
                <span className="text-xs text-slate-400">({formatBytes(file.size)})</span>
              </div>
              <button onClick={() => removeFile(idx)} className="text-slate-400 hover:text-red-600 p-1">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 p-3 rounded-lg">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Primary Action Button */}
      {files.length > 0 && !result && (
        <button
          onClick={handleProcess}
          disabled={isProcessing}
          className="w-full py-3.5 px-6 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            `Run ${tool.name[locale]}`
          )}
        </button>
      )}

      {/* Result & Download Box */}
      {result && (
        <div className="p-5 bg-white border-2 border-emerald-500 rounded-xl space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="font-semibold text-slate-900">{result.filename}</span>
            <span className="text-slate-500">
              {formatBytes(result.originalSizeBytes)} → <strong>{formatBytes(result.outputSizeBytes)}</strong>
            </span>
          </div>
          <button
            onClick={handleDownload}
            className="w-full py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition"
          >
            <Download className="w-5 h-5" />
            Download Result
          </button>
        </div>
      )}
    </div>
  );
}