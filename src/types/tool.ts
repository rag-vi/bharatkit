export type ToolCategory = "formkit" | "imagekit";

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
}

export interface ToolDefinition {
  id: string;
  slug: string;
  category: ToolCategory;
  name: LocalizedText;
  description: LocalizedText;
  acceptedMimeTypes: string[];
  allowMultipleFiles: boolean;
  maxFileSizeMB: number;
  execute: (
    files: File[],
    options?: Record<string, unknown>
  ) => Promise<ToolOutput>;
}