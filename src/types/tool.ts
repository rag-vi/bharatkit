import type { ComponentType } from "react";

export type Locale = "en" | "hi";

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface ToolOutput {
  blob: Blob;
  filename: string;
  mimeType: string;
  originalSizeBytes: number;
  outputSizeBytes: number;
  summary?: string;
}

export interface ToolDefinition {
  id: string;
  slug: string;
  category:
    | "formkit"
    | "imagekit"
    | "calckit"
    | "studentkit"
    | "whatsappkit"
    | "creatorkit"
    | "shopkit";
  name: LocalizedText;
  description: LocalizedText;
  executionMode: "browser" | "server";
  acceptedMimeTypes?: string[];
  allowMultipleFiles?: boolean;
  maxFileSizeMB?: number;
  execute?: (files: File[]) => Promise<ToolOutput>;
  component?: ComponentType;
}