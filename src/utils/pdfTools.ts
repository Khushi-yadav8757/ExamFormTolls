import { PDFDocument } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

export const MAX_PDF_FILE_BYTES = 50 * 1024 * 1024; // 50 MB

export function validatePdfFile(file: File): string | null {
  const isPdfMime = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfMime) {
    return `File "${file.name}" is not a valid PDF document.`;
  }
  if (file.size === 0) {
    return `File "${file.name}" is empty.`;
  }
  if (file.size > MAX_PDF_FILE_BYTES) {
    return `File "${file.name}" exceeds the 50 MB browser processing limit.`;
  }
  return null;
}

export async function getPdfPageCount(file: File): Promise<number> {
  const bytes = await file.arrayBuffer();
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: false });
  return doc.getPageCount();
}

export async function mergePdfFiles(files: File[]): Promise<{ blob: Blob; pageCount: number }> {
  if (files.length < 2) {
    throw new Error('Select at least 2 PDF files to merge.');
  }
  const merged = await PDFDocument.create();
  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const src = await PDFDocument.load(bytes);
    const copied = await merged.copyPages(src, src.getPageIndices());
    copied.forEach((p) => merged.addPage(p));
  }
  const outBytes = await merged.save({ useObjectStreams: true });
  return {
    blob: new Blob([outBytes.slice().buffer as ArrayBuffer], { type: 'application/pdf' }),
    pageCount: merged.getPageCount(),
  };
}

export function parsePageRangeExpression(expr: string, totalPages: number): number[] {
  const trimmed = expr.trim();
  if (!trimmed) {
    throw new Error('Enter page numbers or ranges (for example: 1-3, 5).');
  }
  const pages = new Set<number>();
  const parts = trimmed.split(',').map((s) => s.trim()).filter(Boolean);
  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-').map((s) => s.trim());
      const start = Number(startStr);
      const end = Number(endStr);
      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || end > totalPages) {
        throw new Error(`Invalid page range "${part}". Valid pages are 1 to ${totalPages}.`);
      }
      for (let p = start; p <= end; p++) pages.add(p - 1);
    } else {
      const num = Number(part);
      if (!Number.isInteger(num) || num < 1 || num > totalPages) {
        throw new Error(`Invalid page number "${part}". Valid pages are 1 to ${totalPages}.`);
      }
      pages.add(num - 1);
    }
  }
  return Array.from(pages).sort((a, b) => a - b);
}

export async function extractPdfPages(
  file: File,
  zeroBasedIndices: number[],
): Promise<{ blob: Blob; pageCount: number }> {
  if (zeroBasedIndices.length === 0) {
    throw new Error('Select at least one page to extract.');
  }
  const bytes = await file.arrayBuffer();
  const src = await PDFDocument.load(bytes);
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, zeroBasedIndices);
  copied.forEach((p) => out.addPage(p));
  const outBytes = await out.save({ useObjectStreams: true });
  return {
    blob: new Blob([outBytes.slice().buffer as ArrayBuffer], { type: 'application/pdf' }),
    pageCount: out.getPageCount(),
  };
}

export interface RenderedPdfPage {
  pageNumber: number;
  width: number;
  height: number;
  dataUrl: string;
  blob: Blob;
}

export async function renderPdfPagesToImages(options: {
  file: File;
  scale: number;
  format: 'image/png' | 'image/jpeg';
  quality: number;
  maxPages?: number;
}): Promise<{ pages: RenderedPdfPage[]; totalPages: number }> {
  const { file, scale, format, quality, maxPages = 40 } = options;
  const bytes = new Uint8Array(await file.arrayBuffer());
  const loadingTask = pdfjsLib.getDocument({ data: bytes });
  const pdf = await loadingTask.promise;
  const totalPages = pdf.numPages;
  const renderCount = Math.min(totalPages, maxPages);
  const results: RenderedPdfPage[] = [];

  for (let i = 1; i <= renderCount; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');

    if (format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    await page.render({ canvasContext: ctx, viewport, canvas }).promise;

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Failed to render PDF page.'))),
        format,
        format === 'image/jpeg' ? quality : undefined,
      );
    });
    const dataUrl = canvas.toDataURL(format, format === 'image/jpeg' ? quality : undefined);

    results.push({
      pageNumber: i,
      width: canvas.width,
      height: canvas.height,
      dataUrl,
      blob,
    });
  }

  return { pages: results, totalPages };
}

export async function compressPdfFile(options: {
  file: File;
  mode: 'lossless' | 'scanned-medium' | 'scanned-strong';
}): Promise<{ blob: Blob; pageCount: number }> {
  const { file, mode } = options;
  const rawBytes = await file.arrayBuffer();

  if (mode === 'lossless') {
    const src = await PDFDocument.load(rawBytes);
    src.setTitle('');
    src.setAuthor('');
    src.setSubject('');
    src.setKeywords([]);
    src.setCreator('ExamFormTools');
    const outBytes = await src.save({ useObjectStreams: true });
    return {
      blob: new Blob([outBytes.slice().buffer as ArrayBuffer], { type: 'application/pdf' }),
      pageCount: src.getPageCount(),
    };
  }

  const scale = mode === 'scanned-medium' ? 1.45 : 1.05;
  const quality = mode === 'scanned-medium' ? 0.72 : 0.48;
  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(rawBytes) }).promise;
  const outDoc = await PDFDocument.create();

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const baseViewport = page.getViewport({ scale: 1 });
    const renderViewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(renderViewport.width);
    canvas.height = Math.round(renderViewport.height);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: renderViewport, canvas }).promise;

    const dataUrl = canvas.toDataURL('image/jpeg', quality);
    const base64 = dataUrl.split(',')[1];
    const bin = atob(base64);
    const jpgBytes = new Uint8Array(bin.length);
    for (let j = 0; j < bin.length; j++) jpgBytes[j] = bin.charCodeAt(j);

    const jpgImage = await outDoc.embedJpg(jpgBytes);
    const outPage = outDoc.addPage([baseViewport.width, baseViewport.height]);
    outPage.drawImage(jpgImage, {
      x: 0,
      y: 0,
      width: baseViewport.width,
      height: baseViewport.height,
    });
  }

  const outBytes = await outDoc.save({ useObjectStreams: true });
  return {
    blob: new Blob([outBytes.slice().buffer as ArrayBuffer], { type: 'application/pdf' }),
    pageCount: outDoc.getPageCount(),
  };
}
