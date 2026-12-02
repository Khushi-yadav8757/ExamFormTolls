import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Download, FileText, Plus, ShieldCheck, Trash2, Upload } from 'lucide-react';
import {
  PdfOrientation,
  PdfPageSize,
  PdfQualityPreset,
  formatBytes,
  generatePdfFromImages,
} from '../../utils/imageProcessing';

interface QueuedImage {
  id: string;
  file: File;
  previewUrl: string;
}

export const ImageToPdfTool: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<QueuedImage[]>([]);
  const [pageSize, setPageSize] = useState<PdfPageSize>('a4');
  const [orientation, setOrientation] = useState<PdfOrientation>('auto');
  const [marginMm, setMarginMm] = useState<number>(10);
  const [qualityPreset, setQualityPreset] = useState<PdfQualityPreset>('balanced');
  const [pdfFileName, setPdfFileName] = useState<string>('exam-documents');

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [lastPdfInfo, setLastPdfInfo] = useState<{
    sizeBytes: number;
    pageCount: number;
    url: string;
    fileName: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const imagesRef = useRef<QueuedImage[]>([]);
  imagesRef.current = images;

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, []);

  useEffect(() => {
    return () => {
      if (lastPdfInfo?.url) URL.revokeObjectURL(lastPdfInfo.url);
    };
  }, [lastPdfInfo]);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg('');
    const next: QueuedImage[] = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (!file.type.startsWith('image/')) continue;
      next.push({
        id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }
    if (next.length === 0) {
      setErrorMsg('Please select JPG, PNG, or WebP image files.');
      return;
    }
    setImages((prev) => [...prev, ...next]);
    setLastPdfInfo(null);
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    setImages((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return copy;
    });
    setLastPdfInfo(null);
  };

  const removeImage = (id: string) => {
    setImages((prev) => {
      const found = prev.find((item) => item.id === id);
      if (found) URL.revokeObjectURL(found.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
    setLastPdfInfo(null);
  };

  const clearAll = () => {
    images.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    setImages([]);
    setLastPdfInfo(null);
    setErrorMsg('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleGeneratePdf = async () => {
    if (images.length === 0) {
      setErrorMsg('Add at least one image first.');
      return;
    }
    setIsGenerating(true);
    setErrorMsg('');
    try {
      const res = await generatePdfFromImages({
        items: images.map((item) => ({ file: item.file, name: item.file.name })),
        pageSize,
        orientation,
        marginMm,
        qualityPreset,
      });

      const cleanName = (pdfFileName.trim() || 'exam-documents').replace(/\.pdf$/i, '');
      const url = URL.createObjectURL(res.blob);
      if (lastPdfInfo?.url) URL.revokeObjectURL(lastPdfInfo.url);

      setLastPdfInfo({
        sizeBytes: res.sizeBytes,
        pageCount: res.pageCount,
        url,
        fileName: `${cleanName}.pdf`,
      });

      const link = document.createElement('a');
      link.href = url;
      link.download = `${cleanName}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to create PDF.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-5 bg-slate-50/70 border border-slate-200/90 rounded-2xl p-5">
        <div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              addFiles(e.dataTransfer.files);
            }}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-rose-500 bg-rose-50/80'
                : 'border-slate-300 bg-white hover:border-blue-500 hover:bg-blue-50/30'
            }`}
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md shadow-rose-500/20">
              <Upload className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-slate-900">Add Marksheets, Certificates, or IDs</p>
            <p className="text-xs text-slate-500 mt-1">
              Select one or multiple JPG / PNG images · Merged locally
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="pdf-page-size" className="block text-xs font-semibold text-slate-700 mb-1">
              Page Size
            </label>
            <select
              id="pdf-page-size"
              value={pageSize}
              onChange={(e) => {
                setPageSize(e.target.value as PdfPageSize);
                setLastPdfInfo(null);
              }}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="a4">A4 (Standard India)</option>
              <option value="letter">US Letter</option>
              <option value="fit">Fit to Each Image</option>
            </select>
          </div>

          <div>
            <label htmlFor="pdf-orientation" className="block text-xs font-semibold text-slate-700 mb-1">
              Orientation
            </label>
            <select
              id="pdf-orientation"
              disabled={pageSize === 'fit'}
              value={orientation}
              onChange={(e) => {
                setOrientation(e.target.value as PdfOrientation);
                setLastPdfInfo(null);
              }}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="auto">Auto (Match Photo)</option>
              <option value="portrait">Portrait</option>
              <option value="landscape">Landscape</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="pdf-margin" className="block text-xs font-semibold text-slate-700 mb-1">
              Page Margin
            </label>
            <select
              id="pdf-margin"
              value={marginMm}
              onChange={(e) => {
                setMarginMm(Number(e.target.value));
                setLastPdfInfo(null);
              }}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value={0}>None (0 mm)</option>
              <option value={10}>Small (10 mm)</option>
              <option value={20}>Standard (20 mm)</option>
            </select>
          </div>

          <div>
            <label htmlFor="pdf-quality" className="block text-xs font-semibold text-slate-700 mb-1">
              File Size Preset
            </label>
            <select
              id="pdf-quality"
              value={qualityPreset}
              onChange={(e) => {
                setQualityPreset(e.target.value as PdfQualityPreset);
                setLastPdfInfo(null);
              }}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="high">High Clarity</option>
              <option value="balanced">Balanced (Recommended)</option>
              <option value="compact">Compact (Smallest KB)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="pdf-filename" className="block text-xs font-semibold text-slate-700 mb-1">
            Output Filename
          </label>
          <div className="flex items-center">
            <input
              id="pdf-filename"
              type="text"
              value={pdfFileName}
              onChange={(e) => setPdfFileName(e.target.value)}
              placeholder="exam-documents"
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <span className="px-3 py-2 text-sm font-mono text-slate-500 bg-slate-100 border border-l-0 border-slate-200 rounded-r-xl">
              .pdf
            </span>
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
            {errorMsg}
          </p>
        )}
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between min-h-[430px] shadow-sm">
        {images.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-100 border border-rose-200/70 text-rose-600 flex items-center justify-center mb-4">
              <FileText className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-bold font-display text-slate-900">No document pages added yet</h4>
            <p className="text-sm text-slate-500 max-w-md mt-1.5 leading-relaxed">
              Upload photos of your 10th/12th marksheet, category certificate, or ID card to combine them into a clean, compact PDF.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-6 px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-xl hover:from-blue-800 hover:to-indigo-800 shadow-md shadow-blue-700/20 transition-all cursor-pointer"
            >
              Choose Images from Device
            </button>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Zero server uploads
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <span className="text-sm font-bold text-slate-900 tabular-nums">
                Document Pages ({images.length})
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add More
                </button>
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            </div>

            <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
              {images.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50/50 hover:bg-white transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 text-xs font-mono font-semibold text-slate-500 tabular-nums text-center shrink-0">
                      {idx + 1}.
                    </span>
                    <img
                      src={item.previewUrl}
                      alt={`Page ${idx + 1}: ${item.file.name}`}
                      className="w-11 h-11 object-cover rounded-lg border border-slate-200 bg-white shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{item.file.name}</p>
                      <p className="text-xs font-mono text-slate-500 tabular-nums">
                        {formatBytes(item.file.size)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveImage(idx, -1)}
                      aria-label={`Move page ${idx + 1} up`}
                      className="p-1.5 text-slate-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === images.length - 1}
                      onClick={() => moveImage(idx, 1)}
                      aria-label={`Move page ${idx + 1} down`}
                      className="p-1.5 text-slate-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeImage(item.id)}
                      aria-label={`Remove page ${idx + 1}`}
                      className="p-1.5 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {lastPdfInfo && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl px-4 py-3">
                <span>
                  PDF ready: <strong className="font-mono">{lastPdfInfo.fileName}</strong> ·{' '}
                  <span className="font-mono tabular-nums">{lastPdfInfo.pageCount} page(s)</span> ·{' '}
                  <span className="font-mono tabular-nums">{formatBytes(lastPdfInfo.sizeBytes)}</span>
                </span>
                <a
                  href={lastPdfInfo.url}
                  download={lastPdfInfo.fileName}
                  className="font-bold underline hover:text-emerald-950"
                >
                  Download again
                </a>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                disabled={isGenerating}
                onClick={handleGeneratePdf}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-700 rounded-xl hover:from-blue-800 hover:to-indigo-800 shadow-md shadow-blue-700/20 disabled:opacity-50 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {isGenerating
                  ? 'Building PDF Locally...'
                  : `Convert ${images.length} Image${images.length > 1 ? 's' : ''} to PDF`}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
