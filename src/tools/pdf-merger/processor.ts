import { PDFDocument } from "@cantoo/pdf-lib";
import { ToolOutput } from "@/types/tool";

const MAX_TOTAL_SIZE_BYTES = 50 * 1024 * 1024; // Matches maxFileSizeMB: 50 in index.ts

export async function mergePdfs(files: File[]): Promise<ToolOutput> {
  // Case #1 & #2: Ensure at least 2 files are provided
  if (!files || files.length < 2) {
    throw new Error("Please select at least 2 PDF files to merge.");
  }

  // Case #8: Guard against browser tab crashes on huge file batches
  const originalSizeBytes = files.reduce((sum, file) => sum + file.size, 0);
  if (originalSizeBytes > MAX_TOTAL_SIZE_BYTES) {
    throw new Error(
      "Combined file size exceeds 50 MB. Please merge fewer or smaller PDFs."
    );
  }

  const mergedPdf = await PDFDocument.create();
  let totalCopiedPages = 0;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const label = file.name || `File #${i + 1}`;

    // Case #5: Reject non-PDF files even if drag-and-drop bypassed accept filters
    const isPdfMime = file.type === "application/pdf";
    const isPdfExt = file.name.toLowerCase().endsWith(".pdf");
    if (!isPdfMime && !isPdfExt) {
      throw new Error(`"${label}" is not a valid PDF file.`);
    }

    // Case #4a: Reject empty (0-byte) files immediately
    if (file.size === 0) {
      throw new Error(`"${label}" is empty (0 bytes) and cannot be merged.`);
    }

    let arrayBuffer: ArrayBuffer;
    try {
      arrayBuffer = await file.arrayBuffer();
    } catch {
      throw new Error(`Could not read "${label}". Please re-select the file.`);
    }

    // Case #4b: Verify the PDF magic header (%PDF-) before parsing
    const headerBytes = new Uint8Array(arrayBuffer.slice(0, 5));
    const header = String.fromCharCode(...headerBytes);
    if (!header.startsWith("%PDF-")) {
      throw new Error(
        `"${label}" is corrupted or is not a real PDF (for example, a renamed image or Word file).`
      );
    }

    // Case #3 & #4c: Parse PDF safely and catch password-protected or broken files
    let donorPdf: PDFDocument;
    try {
      donorPdf = await PDFDocument.load(arrayBuffer);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message.toLowerCase() : "";
      if (msg.includes("encrypt") || msg.includes("password")) {
        throw new Error(
          `"${label}" is password-protected (like an Aadhaar or bank statement PDF). Please unlock it first.`
        );
      }
      throw new Error(
        `"${label}" appears to be corrupted or uses an unsupported PDF format.`
      );
    }

    // Check for 0-page PDFs
    const pageIndices = donorPdf.getPageIndices();
    if (pageIndices.length === 0) {
      throw new Error(`"${label}" contains 0 pages and cannot be merged.`);
    }

    // Cases #6 & #7: Copy pages while preserving each page's original size and rotation
    try {
      const copiedPages = await mergedPdf.copyPages(donorPdf, pageIndices);
      copiedPages.forEach((page) => {
        mergedPdf.addPage(page);
      });
      totalCopiedPages += copiedPages.length;
    } catch {
      throw new Error(
        `Failed to copy pages from "${label}". The file may have damaged internal page objects.`
      );
    }
  }

  if (totalCopiedPages === 0) {
    throw new Error("No valid pages were found across the selected PDFs.");
  }

  // Save final PDF and wrap in Blob (TypeScript-safe Uint8Array)
  try {
    const mergedBytes = await mergedPdf.save();
    const blob = new Blob([new Uint8Array(mergedBytes)], {
      type: "application/pdf",
    });

    return {
      blob,
      filename: "merged-bharatkit.pdf",
      mimeType: "application/pdf",
      originalSizeBytes,
      outputSizeBytes: blob.size,
    };
  } catch {
    throw new Error(
      "Failed to generate the final merged PDF. Try merging fewer files at once."
    );
  }
}