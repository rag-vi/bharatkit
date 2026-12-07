import { PDFDocument } from "@cantoo/pdf-lib";
import { ToolOutput } from "@/types/tool";

export async function mergePdfs(files: File[]): Promise<ToolOutput> {
  if (files.length < 2) {
    throw new Error("Please select at least 2 PDF files to merge.");
  }

  // 1. Track total input file size
  const originalSizeBytes = files.reduce((sum, file) => sum + file.size, 0);

  // 2. Create a new blank PDF document
  const mergedPdf = await PDFDocument.create();

  // 3. Loop through each uploaded PDF, read its bytes, and copy its pages
  for (const file of files) {
    const arrayBuffer = await file.arrayBuffer();
    const donorPdf = await PDFDocument.load(arrayBuffer);
    const copiedPages = await mergedPdf.copyPages(
      donorPdf,
      donorPdf.getPageIndices()
    );

    copiedPages.forEach((page) => {
      mergedPdf.addPage(page);
    });
  }

  // 4. Save the final combined PDF as raw bytes and wrap in a downloadable Blob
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
}