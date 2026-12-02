import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  Layers,
  Minimize2,
  Plus,
  Scissors,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { PdfToolKey } from '../../types/routes';
import { getToolVisual } from '../ui/ToolVisuals';
import { ImageToPdfTool } from './ImageToPdfTool';
import { formatBytes } from '../../utils/imageProcessing';
import {
  RenderedPdfPage,
  compressPdfFile,
  extractPdfPages,
  getPdfPageCount,
  mergePdfFiles,
  parsePageRangeExpression,
  renderPdfPagesToImages,
  validatePdfFile,
} from '../../utils/pdfTools';

interface PdfToolsSuiteProps {
  activeTool: PdfToolKey;
  onSelectTool: (tool: PdfToolKey) => void;
}

const PDF_TOOL_TABS: { id: PdfToolKey; label: string; subtitle: string }[] = [
  {
    id: 'pdf-compressor',
    label: 'PDF Compressor',
    subtitle: 'Shrink heavy marksheet & certificate PDFs locally for strict portal KB limits.',
  },
  {
    id: 'pdf-merger',
    label: 'PDF Merger',
    subtitle: 'Combine 10th, 12th, degree & ID PDFs into a single ordered document.',
  },
  {
    id: 'pdf-splitter',
    label: 'PDF Splitter',
    subtitle: 'Extract specific pages or burst multi-page notifications into separate PDFs.',
  },
  {
    id: 'image-to-pdf',
    label: 'Image to PDF',
    subtitle: 'Turn scanned JPG/PNG documents into clean A4 or fitted multi-page PDFs.',
  },
  {
    id: 'pdf-page-preview',
    label: 'PDF Page Preview',
    subtitle: 'Visually inspect every page of your PDF offline before portal upload.',
  },
  {
    id: 'pdf-to-image',
    label: 'PDF to Image',
    subtitle: 'Export PDF pages into crisp PNG or JPG images directly in your browser.',
  },
];

export const PdfToolsSuite: React.FC<PdfToolsSuiteProps> = ({ activeTool, onSelectTool }) => {
  const activeTab = PDF_TOOL_TABS.find((t) => t.id === activeTool) || PDF_TOOL_TABS[0];
  const activeVisual = getToolVisual(activeTab.id);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {PDF_TOOL_TABS.map((tab) => {
          const vis = getToolVisual(tab.id);
          const isActive = activeTool === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTool(tab.id)}
              className={`group p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                isActive
                  ? 'bg-gradient-to-b from-indigo-50 to-white border-indigo-500 ring-2 ring-indigo-500/15 shadow-md shadow-indigo-900/10'
                  : 'bg-white border-slate-200/90 hover:border-indigo-300 hover:-translate-y-0.5 hover:shadow-md'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${vis.gradientClass} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}
              >
                {vis.icon}
              </div>
              <span
                className={`text-xs font-bold leading-snug ${
                  isActive ? 'text-indigo-900' : 'text-slate-800 group-hover:text-indigo-800'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200/90 rounded-[24px] shadow-xl shadow-slate-900/[0.04] overflow-hidden">
        <div className="px-5 sm:px-7 py-4 sm:py-5 bg-gradient-to-r from-slate-50 via-white to-indigo-50/40 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${activeVisual.gradientClass} shadow-md flex items-center justify-center shrink-0`}
            >
              {activeVisual.icon}
            </div>
            <div>
              <h2 className="text-lg font-extrabold font-display text-slate-900">{activeTab.label}</h2>
              <p className="text-xs text-slate-600 mt-0.5">{activeTab.subtitle}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Client-Side PDF
          </span>
        </div>

        <div className="p-5 sm:p-7">
          {activeTool === 'pdf-compressor' && <PdfCompressorPanel />}
          {activeTool === 'pdf-merger' && <PdfMergerPanel />}
          {activeTool === 'pdf-splitter' && <PdfSplitterPanel />}
          {activeTool === 'image-to-pdf' && <ImageToPdfTool />}
          {activeTool === 'pdf-page-preview' && <PdfPreviewOrImagePanel mode="preview" />}
          {activeTool === 'pdf-to-image' && <PdfPreviewOrImagePanel mode="to-image" />}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 1. PDF Compressor ---------------- */
const PdfCompressorPanel: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [mode, setMode] = useState<'scanned-medium' | 'scanned-strong' | 'lossless'>('scanned-medium');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [output, setOutput] = useState<{ url: string; sizeBytes: number; pageCount: number } | null>(null);

  useEffect(() => {
    return () => {
      if (output?.url) URL.revokeObjectURL(output.url);
    };
  }, [output]);

  const handleFile = async (f: File | undefined) => {
    if (!f) return;
    const err = validatePdfFile(f);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    setOutput(null);
    try {
      const count = await getPdfPageCount(f);
      setFile(f);
      setPageCount(count);
    } catch {
      setError('Could not read this PDF. Make sure it is not password-protected or corrupted.');
    }
  };

  const runCompress = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const res = await compressPdfFile({ file, mode });
      if (output?.url) URL.revokeObjectURL(output.url);
      const url = URL.createObjectURL(res.blob);
      setOutput({ url, sizeBytes: res.blob.size, pageCount: res.pageCount });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'PDF compression failed.');
    } finally {
      setLoading(false);
    }
  };

  const savedPct =
    file && output && file.size > 0
      ? Math.round(((file.size - output.sizeBytes) / file.size) * 100)
      : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 space-y-4">
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="group w-full border-2 border-dashed border-indigo-300/90 bg-white rounded-2xl p-6 text-center hover:border-indigo-500 hover:bg-indigo-50/30 transition-all cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-sm font-bold text-slate-900">
            {file ? file.name : 'Upload PDF to Compress'}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {file ? `${formatBytes(file.size)} · ${pageCount} page(s)` : 'PDF documents up to 50 MB · Local only'}
          </p>
        </button>

        <div className="space-y-2.5">
          <span className="block text-xs font-semibold text-slate-700">Compression Method</span>
          {(
            [
              {
                id: 'scanned-medium',
                title: 'Balanced Scanned PDF (Recommended)',
                desc: 'Re-encodes heavy scanned marksheets/certificates at readable quality.',
              },
              {
                id: 'scanned-strong',
                title: 'Strong Compression (Smallest KB)',
                desc: 'Best for strict 200–300 KB portal limits on multi-page scans.',
              },
              {
                id: 'lossless',
                title: 'Lossless Structure Cleanup',
                desc: 'Keeps vector text sharp while stripping metadata and optimizing streams.',
              },
            ] as const
          ).map((opt) => (
            <label
              key={opt.id}
              className={`block p-3.5 border rounded-xl cursor-pointer transition-all ${
                mode === opt.id
                  ? 'bg-indigo-50/70 border-indigo-500 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <input
                  type="radio"
                  name="pdf-compress-mode"
                  checked={mode === opt.id}
                  onChange={() => setMode(opt.id)}
                  className="text-indigo-600"
                />
                <span className="text-xs font-bold text-slate-900">{opt.title}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1 pl-6">{opt.desc}</p>
            </label>
          ))}
        </div>

        <button
          type="button"
          disabled={!file || loading}
          onClick={runCompress}
          className="w-full py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl shadow-md shadow-indigo-600/20 hover:from-indigo-700 hover:to-violet-700 disabled:opacity-40 cursor-pointer"
        >
          {loading ? 'Compressing Locally...' : 'Compress PDF'}
        </button>

        {error && (
          <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 min-h-[340px] flex flex-col justify-center shadow-sm">
        {!output ? (
          <div className="text-center space-y-2.5 py-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-100 border border-indigo-200/70 flex items-center justify-center mx-auto">
              <Minimize2 className="w-7 h-7 text-indigo-700" />
            </div>
            <p className="text-base font-bold font-display text-slate-900">Ready to compress your PDF</p>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Select a certificate or marksheet PDF and choose a compression level. Processing happens strictly inside your browser.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-4 bg-slate-50/90 border border-slate-200/80 rounded-2xl p-4 text-center">
              <div>
                <p className="text-xs font-medium text-slate-500">Original Size</p>
                <p className="text-base font-bold font-mono text-slate-900 tabular-nums mt-1">
                  {file ? formatBytes(file.size) : ''}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Compressed Size</p>
                <p className="text-base font-bold font-mono text-indigo-700 tabular-nums mt-1">
                  {formatBytes(output.sizeBytes)}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Change</p>
                <p
                  className={`text-base font-bold font-mono tabular-nums mt-1 ${
                    savedPct > 0 ? 'text-emerald-700' : 'text-slate-700'
                  }`}
                >
                  {savedPct > 0 ? `-${savedPct}%` : 'Optimized'}
                </p>
              </div>
            </div>

            {savedPct <= 0 && mode !== 'lossless' && (
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5">
                This file was already tightly compressed. Try &ldquo;Strong Compression&rdquo; or &ldquo;Lossless Structure Cleanup&rdquo; for best results.
              </p>
            )}

            <div className="flex justify-end">
              <a
                href={output.url}
                download={`compressed-${file?.name || 'document.pdf'}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl shadow-md hover:from-indigo-700 hover:to-violet-700"
              >
                <Download className="w-4 h-4" />
                Download Compressed PDF
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- 2. PDF Merger ---------------- */
interface QueuedPdf {
  id: string;
  file: File;
  pageCount: number;
}

const PdfMergerPanel: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [pdfs, setPdfs] = useState<QueuedPdf[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [mergedUrl, setMergedUrl] = useState<{ url: string; sizeBytes: number; pageCount: number } | null>(null);

  useEffect(() => {
    return () => {
      if (mergedUrl?.url) URL.revokeObjectURL(mergedUrl.url);
    };
  }, [mergedUrl]);

  const addPdfFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError('');
    setMergedUrl(null);
    const next: QueuedPdf[] = [];
    for (let i = 0; i < fileList.length; i++) {
      const f = fileList[i];
      const err = validatePdfFile(f);
      if (err) {
        setError(err);
        continue;
      }
      try {
        const pageCount = await getPdfPageCount(f);
        next.push({
          id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
          file: f,
          pageCount,
        });
      } catch {
        setError(`Could not read "${f.name}". Encrypted PDFs cannot be merged locally.`);
      }
    }
    setPdfs((prev) => [...prev, ...next]);
  };

  const movePdf = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= pdfs.length) return;
    setPdfs((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return copy;
    });
    setMergedUrl(null);
  };

  const runMerge = async () => {
    if (pdfs.length < 2) {
      setError('Add at least 2 PDF files to merge.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await mergePdfFiles(pdfs.map((p) => p.file));
      if (mergedUrl?.url) URL.revokeObjectURL(mergedUrl.url);
      setMergedUrl({
        url: URL.createObjectURL(res.blob),
        sizeBytes: res.blob.size,
        pageCount: res.pageCount,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'PDF merge failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold font-display text-slate-900">Combine Multiple PDFs into One File</h3>
          <p className="text-xs text-slate-500">Upload 2 or more PDFs, arrange their order, and merge offline.</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => addPdfFiles(e.target.files)}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl shadow-md shadow-blue-600/20 hover:from-blue-700 hover:to-cyan-700 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add PDF Files
        </button>
      </div>

      {error && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
          {error}
        </p>
      )}

      {pdfs.length === 0 ? (
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-2xl p-10 text-center cursor-pointer transition-colors"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-100 border border-blue-200/70 flex items-center justify-center mx-auto mb-3">
            <Layers className="w-7 h-7 text-blue-700" />
          </div>
          <p className="text-base font-bold font-display text-slate-900">No PDF files queued</p>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            Ideal for combining 10th marksheet, 12th marksheet, and graduation certificates into one upload.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {pdfs.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-3.5 border border-slate-200/90 rounded-xl bg-slate-50/70 hover:bg-white transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 h-6 rounded-lg bg-blue-100 text-blue-800 text-xs font-mono font-bold tabular-nums flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{item.file.name}</p>
                  <p className="text-xs font-mono text-slate-500 tabular-nums">
                    {item.pageCount} page(s) · {formatBytes(item.file.size)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => movePdf(idx, -1)}
                  aria-label="Move PDF up"
                  className="p-1.5 text-slate-600 hover:bg-blue-50 rounded-lg disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === pdfs.length - 1}
                  onClick={() => movePdf(idx, 1)}
                  aria-label="Move PDF down"
                  className="p-1.5 text-slate-600 hover:bg-blue-50 rounded-lg disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPdfs((prev) => prev.filter((p) => p.id !== item.id));
                    setMergedUrl(null);
                  }}
                  aria-label="Remove PDF"
                  className="p-1.5 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/80">
            <button
              type="button"
              onClick={() => {
                setPdfs([]);
                setMergedUrl(null);
              }}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
            >
              Clear List
            </button>
            <div className="flex flex-wrap items-center gap-3">
              {mergedUrl && (
                <a
                  href={mergedUrl.url}
                  download="merged-documents.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl hover:bg-emerald-100"
                >
                  <Download className="w-4 h-4" />
                  Download Merged PDF ({mergedUrl.pageCount} pages · {formatBytes(mergedUrl.sizeBytes)})
                </a>
              )}
              <button
                type="button"
                disabled={pdfs.length < 2 || loading}
                onClick={runMerge}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-md hover:from-blue-800 hover:to-indigo-700 disabled:opacity-40 cursor-pointer"
              >
                {loading ? 'Merging...' : `Merge ${pdfs.length} PDFs`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- 3. PDF Splitter ---------------- */
const PdfSplitterPanel: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [rangeExpr, setRangeExpr] = useState<string>('1');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [extracted, setExtracted] = useState<{ url: string; label: string; sizeBytes: number }[]>([]);

  useEffect(() => {
    return () => {
      extracted.forEach((e) => URL.revokeObjectURL(e.url));
    };
  }, [extracted]);

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    const err = validatePdfFile(f);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    setExtracted([]);
    try {
      const count = await getPdfPageCount(f);
      setFile(f);
      setTotalPages(count);
      setRangeExpr(count > 1 ? `1-${Math.min(2, count)}` : '1');
    } catch {
      setError('Unable to read PDF pages.');
    }
  };

  const extractRange = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const indices = parsePageRangeExpression(rangeExpr, totalPages);
      const res = await extractPdfPages(file, indices);
      extracted.forEach((e) => URL.revokeObjectURL(e.url));
      setExtracted([
        {
          url: URL.createObjectURL(res.blob),
          label: `Pages ${rangeExpr} (${res.pageCount} page${res.pageCount > 1 ? 's' : ''})`,
          sizeBytes: res.blob.size,
        },
      ]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Split failed.');
    } finally {
      setLoading(false);
    }
  };

  const splitAllPages = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const results: { url: string; label: string; sizeBytes: number }[] = [];
      const limit = Math.min(totalPages, 25);
      for (let i = 0; i < limit; i++) {
        const res = await extractPdfPages(file, [i]);
        results.push({
          url: URL.createObjectURL(res.blob),
          label: `Page ${i + 1}`,
          sizeBytes: res.blob.size,
        });
      }
      extracted.forEach((e) => URL.revokeObjectURL(e.url));
      setExtracted(results);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to split pages.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 space-y-4">
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="group w-full border-2 border-dashed border-fuchsia-300/90 bg-white rounded-2xl p-6 text-center hover:border-fuchsia-500 hover:bg-fuchsia-50/30 transition-all cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-600 to-purple-600 text-white shadow-md shadow-fuchsia-600/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-sm font-bold text-slate-900">
            {file ? file.name : 'Upload PDF to Split or Extract'}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {file ? `${totalPages} total page(s) · ${formatBytes(file.size)}` : 'Select a multi-page PDF'}
          </p>
        </button>

        <div>
          <label htmlFor="split-range" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Page Numbers or Ranges (e.g., 1-3, 5)
          </label>
          <input
            id="split-range"
            type="text"
            disabled={!file}
            value={rangeExpr}
            onChange={(e) => setRangeExpr(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl disabled:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={!file || loading}
            onClick={extractRange}
            className="py-2.5 px-3 text-xs font-semibold text-white bg-gradient-to-r from-fuchsia-600 to-purple-600 rounded-xl shadow-md shadow-fuchsia-600/20 hover:from-fuchsia-700 hover:to-purple-700 disabled:opacity-40 cursor-pointer"
          >
            Extract Selected
          </button>
          <button
            type="button"
            disabled={!file || loading}
            onClick={splitAllPages}
            className="py-2.5 px-3 text-xs font-semibold text-indigo-800 bg-indigo-50 border border-indigo-200 rounded-xl hover:bg-indigo-100 disabled:opacity-40 cursor-pointer"
          >
            Split Every Page
          </button>
        </div>

        {error && <p className="text-xs text-red-700">{error}</p>}
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 min-h-[320px] shadow-sm">
        {extracted.length === 0 ? (
          <div className="h-60 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-fuchsia-50 to-purple-100 border border-fuchsia-200/70 flex items-center justify-center mb-3">
              <Scissors className="w-7 h-7 text-fuchsia-700" />
            </div>
            <p className="text-base font-bold font-display text-slate-900">Extract Specific Pages from Any PDF</p>
            <p className="text-xs text-slate-500 mt-1 max-w-sm leading-relaxed">
              Extract just your Admit Card page from a multi-page notice or separate individual certificates.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-700">Ready for Download ({extracted.length})</p>
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {extracted.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3.5 border border-slate-200/80 rounded-xl bg-slate-50/70"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                    <p className="text-xs font-mono text-slate-500 tabular-nums">{formatBytes(item.sizeBytes)}</p>
                  </div>
                  <a
                    href={item.url}
                    download={`split-${i + 1}-${file?.name || 'doc.pdf'}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl hover:from-blue-800 hover:to-indigo-700"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- 5 & 6. PDF Page Preview & PDF to Image ---------------- */
const PdfPreviewOrImagePanel: React.FC<{ mode: 'preview' | 'to-image' }> = ({ mode }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [scale, setScale] = useState<number>(mode === 'to-image' ? 1.5 : 1.2);
  const [format, setFormat] = useState<'image/png' | 'image/jpeg'>('image/png');
  const [pages, setPages] = useState<RenderedPdfPage[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const processFile = async (targetFile: File, nextScale: number, nextFormat: 'image/png' | 'image/jpeg') => {
    setLoading(true);
    setError('');
    try {
      const res = await renderPdfPagesToImages({
        file: targetFile,
        scale: nextScale,
        format: nextFormat,
        quality: 0.92,
      });
      setPages(res.pages);
      setTotalPages(res.totalPages);
    } catch {
      setError('Could not render PDF pages. Ensure the file is a valid, non-encrypted PDF.');
    } finally {
      setLoading(false);
    }
  };

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    const err = validatePdfFile(f);
    if (err) {
      setError(err);
      return;
    }
    setFile(f);
    await processFile(f, scale, format);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50/90 border border-slate-200/90 rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-md shadow-blue-700/20 hover:from-blue-800 hover:to-indigo-700 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            {file ? 'Change PDF' : 'Select PDF File'}
          </button>
          {file && (
            <span className="text-xs font-mono font-medium text-slate-600 tabular-nums">
              {file.name} · {totalPages} page(s) · {formatBytes(file.size)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
            <span>Resolution:</span>
            <select
              value={scale}
              onChange={(e) => {
                const s = Number(e.target.value);
                setScale(s);
                if (file) processFile(file, s, format);
              }}
              className="px-2.5 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-xl"
            >
              <option value={1}>1× (Fast Preview)</option>
              <option value={1.5}>1.5× (Standard)</option>
              <option value={2}>2× (High Resolution)</option>
            </select>
          </label>

          {mode === 'to-image' && (
            <label className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
              <span>Format:</span>
              <select
                value={format}
                onChange={(e) => {
                  const fmt = e.target.value as 'image/png' | 'image/jpeg';
                  setFormat(fmt);
                  if (file) processFile(file, scale, fmt);
                }}
                className="px-2.5 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-xl"
              >
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPG</option>
              </select>
            </label>
          )}
        </div>
      </div>

      {error && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
          {error}
        </p>
      )}

      {loading ? (
        <div className="py-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold">
            Rendering PDF pages locally in browser...
          </div>
        </div>
      ) : pages.length === 0 ? (
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-2xl p-10 text-center cursor-pointer transition-colors"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-50 to-indigo-100 border border-sky-200/70 flex items-center justify-center mx-auto mb-3">
            <Eye className="w-7 h-7 text-sky-700" />
          </div>
          <p className="text-base font-bold font-display text-slate-900">
            {mode === 'preview' ? 'Browser PDF Page Preview' : 'Convert PDF Pages to PNG or JPG'}
          </p>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            Inspect every page visually before uploading your PDF to an exam portal, or export pages as images.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pages.map((p) => (
            <div key={p.pageNumber} className="border border-slate-200/90 rounded-2xl p-4 bg-slate-50/60 space-y-3 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="font-bold text-slate-900">Page {p.pageNumber}</span>
                <span className="font-mono tabular-nums">
                  {p.width}×{p.height} px · {formatBytes(p.blob.size)}
                </span>
              </div>
              <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden flex items-center justify-center p-2 h-64">
                <img
                  src={p.dataUrl}
                  alt={`Rendered PDF page ${p.pageNumber}`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <a
                href={p.dataUrl}
                download={`${file?.name.replace(/\.pdf$/i, '') || 'page'}-p${p.pageNumber}.${
                  format === 'image/png' ? 'png' : 'jpg'
                }`}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download Page {p.pageNumber} ({format === 'image/png' ? 'PNG' : 'JPG'})
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
