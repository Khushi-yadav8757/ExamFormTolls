import React, { useEffect, useRef, useState } from 'react';
import { Download, Image as ImageIcon, RotateCcw, ShieldCheck, Upload } from 'lucide-react';
import {
  FitMode,
  OutputFormat,
  ProcessedImageResult,
  formatBytes,
  loadImageFromFile,
  processPhotoImage,
} from '../../utils/imageProcessing';

interface PhotoPreset {
  id: string;
  label: string;
  width: number;
  height: number;
  targetMaxKb: number;
  note: string;
}

const PHOTO_PRESETS: PhotoPreset[] = [
  {
    id: 'upsc-ssc',
    label: 'UPSC / SSC',
    width: 350,
    height: 450,
    targetMaxKb: 45,
    note: '350 × 450 px · Max 45 KB (20–50 KB range)',
  },
  {
    id: 'ibps-sbi',
    label: 'IBPS / SBI',
    width: 200,
    height: 230,
    targetMaxKb: 45,
    note: '200 × 230 px · Max 45 KB (20–50 KB range)',
  },
  {
    id: 'nta',
    label: 'NTA (JEE / NEET)',
    width: 200,
    height: 260,
    targetMaxKb: 150,
    note: '200 × 260 px · Max 150 KB (10–200 KB range)',
  },
  {
    id: 'rrb',
    label: 'RRB Railway',
    width: 320,
    height: 400,
    targetMaxKb: 45,
    note: '320 × 400 px · Max 45 KB (20–50 KB range)',
  },
  {
    id: 'passport-300dpi',
    label: '3.5 × 4.5 cm (300 DPI)',
    width: 413,
    height: 531,
    targetMaxKb: 100,
    note: '413 × 531 px · Standard print passport size',
  },
];

export const PhotoResizerTool: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [sourcePreviewUrl, setSourcePreviewUrl] = useState<string>('');
  const [activePresetId, setActivePresetId] = useState<string>('upsc-ssc');

  const [width, setWidth] = useState<number>(350);
  const [height, setHeight] = useState<number>(450);
  const [lockAspect, setLockAspect] = useState<boolean>(false);
  const [fitMode, setFitMode] = useState<FitMode>('cover');
  const [format, setFormat] = useState<OutputFormat>('image/jpeg');
  const [quality, setQuality] = useState<number>(0.9);
  const [enableTargetKb, setEnableTargetKb] = useState<boolean>(true);
  const [targetMaxKb, setTargetMaxKb] = useState<number>(45);

  const [addNameDateStamp, setAddNameDateStamp] = useState<boolean>(false);
  const [applicantName, setApplicantName] = useState<string>('');
  const [photoDate, setPhotoDate] = useState<string>('02-12-2026');

  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid JPG, PNG, or WebP image file.');
      return;
    }
    setErrorMsg('');
    try {
      const img = await loadImageFromFile(file);
      const previewUrl = URL.createObjectURL(file);
      if (sourcePreviewUrl) URL.revokeObjectURL(sourcePreviewUrl);
      setSourceFile(file);
      setSourceImg(img);
      setSourcePreviewUrl(previewUrl);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load this image.');
    }
  };

  useEffect(() => {
    return () => {
      if (sourcePreviewUrl) URL.revokeObjectURL(sourcePreviewUrl);
    };
  }, [sourcePreviewUrl]);

  useEffect(() => {
    if (!sourceImg) {
      setResult(null);
      return;
    }

    let cancelled = false;
    setIsProcessing(true);
    setErrorMsg('');

    const timer = window.setTimeout(async () => {
      try {
        const processed = await processPhotoImage({
          img: sourceImg,
          width,
          height,
          format,
          fitMode,
          quality,
          targetMaxKb: enableTargetKb ? targetMaxKb : null,
          addNameDateStamp,
          applicantName,
          photoDate,
        });
        if (!cancelled) {
          setResult(processed);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : 'Failed to process photo.');
        }
      } finally {
        if (!cancelled) {
          setIsProcessing(false);
        }
      }
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    sourceImg,
    width,
    height,
    format,
    fitMode,
    quality,
    enableTargetKb,
    targetMaxKb,
    addNameDateStamp,
    applicantName,
    photoDate,
  ]);

  const applyPreset = (preset: PhotoPreset) => {
    setActivePresetId(preset.id);
    setWidth(preset.width);
    setHeight(preset.height);
    setTargetMaxKb(preset.targetMaxKb);
    setEnableTargetKb(true);
    setFormat('image/jpeg');
  };

  const handleWidthChange = (nextW: number) => {
    setActivePresetId('custom');
    const cleanW = Math.max(40, Math.min(4000, nextW || 40));
    if (lockAspect && sourceImg) {
      const ratio = (sourceImg.naturalHeight || sourceImg.height) / (sourceImg.naturalWidth || sourceImg.width);
      setHeight(Math.max(40, Math.round(cleanW * ratio)));
    }
    setWidth(cleanW);
  };

  const handleHeightChange = (nextH: number) => {
    setActivePresetId('custom');
    const cleanH = Math.max(40, Math.min(4000, nextH || 40));
    if (lockAspect && sourceImg) {
      const ratio = (sourceImg.naturalWidth || sourceImg.width) / (sourceImg.naturalHeight || sourceImg.height);
      setWidth(Math.max(40, Math.round(cleanH * ratio)));
    }
    setHeight(cleanH);
  };

  const handleDownload = () => {
    if (!result) return;
    const ext = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg';
    const base = sourceFile?.name.replace(/\.[^.]+$/, '') || 'exam-photo';
    const link = document.createElement('a');
    link.href = result.dataUrl;
    link.download = `${base}-${result.width}x${result.height}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    if (sourcePreviewUrl) URL.revokeObjectURL(sourcePreviewUrl);
    setSourceFile(null);
    setSourceImg(null);
    setSourcePreviewUrl('');
    setResult(null);
    setErrorMsg('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const activePreset = PHOTO_PRESETS.find((p) => p.id === activePresetId);

  return (
    <div className="space-y-6">
      <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-bold text-slate-700">Official Exam Photo Presets</span>
          {activePreset && (
            <span className="text-xs text-blue-700 font-mono font-medium tabular-nums">
              {activePreset.note}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {PHOTO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activePresetId === preset.id
                  ? 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white border-transparent shadow-md shadow-blue-700/20'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50/50'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-5 bg-slate-50/70 border border-slate-200/90 rounded-2xl p-5">
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => handleFileSelected(e.target.files?.[0])}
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
                handleFileSelected(e.dataTransfer.files?.[0]);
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
                  ? 'border-blue-600 bg-blue-50/90 scale-[0.99]'
                  : 'border-slate-300 bg-white hover:border-blue-500 hover:bg-blue-50/30'
              }`}
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md shadow-blue-600/20">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-slate-900">
                {sourceFile ? sourceFile.name : 'Upload Passport Photo'}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Drag and drop JPG, PNG, or WebP · Never leaves your device
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="photo-width" className="block text-xs font-semibold text-slate-700 mb-1">
                Width (px)
              </label>
              <input
                id="photo-width"
                type="number"
                min={40}
                max={4000}
                value={width}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label htmlFor="photo-height" className="block text-xs font-semibold text-slate-700 mb-1">
                Height (px)
              </label>
              <input
                id="photo-height"
                type="number"
                min={40}
                max={4000}
                value={height}
                onChange={(e) => handleHeightChange(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={lockAspect}
                onChange={(e) => setLockAspect(e.target.checked)}
                className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              Lock aspect ratio
            </label>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500">Fit:</span>
              <select
                aria-label="Image fit mode"
                value={fitMode}
                onChange={(e) => setFitMode(e.target.value as FitMode)}
                className="text-xs font-medium bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="cover">Center Crop</option>
                <option value="contain">Fit with White Margin</option>
                <option value="stretch">Exact Stretch</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200/80">
            <div>
              <label htmlFor="photo-format" className="block text-xs font-semibold text-slate-700 mb-1">
                Output Format
              </label>
              <select
                id="photo-format"
                value={format}
                onChange={(e) => setFormat(e.target.value as OutputFormat)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="image/jpeg">JPG / JPEG</option>
                <option value="image/png">PNG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>
            <div>
              <label htmlFor="photo-target-kb" className="block text-xs font-semibold text-slate-700 mb-1">
                Max File Size (KB)
              </label>
              <input
                id="photo-target-kb"
                type="number"
                min={5}
                max={2000}
                disabled={!enableTargetKb || format === 'image/png'}
                value={targetMaxKb}
                onChange={(e) => setTargetMaxKb(Math.max(5, Number(e.target.value) || 5))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={enableTargetKb}
                disabled={format === 'image/png'}
                onChange={(e) => setEnableTargetKb(e.target.checked)}
                className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              Auto-compress under Max KB
            </label>
            {(!enableTargetKb || format === 'image/png') && format !== 'image/png' && (
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                Quality: {Math.round(quality * 100)}%
              </span>
            )}
          </div>

          {!enableTargetKb && format !== 'image/png' && (
            <input
              type="range"
              min={0.1}
              max={1}
              step={0.02}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              aria-label="JPEG quality"
              className="w-full accent-blue-700"
            />
          )}

          <div className="pt-3 border-t border-slate-200/80 space-y-3">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={addNameDateStamp}
                onChange={(e) => setAddNameDateStamp(e.target.checked)}
                className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              Add Name &amp; Date of Photo strip (SSC / State PSC)
            </label>

            {addNameDateStamp && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  placeholder="Applicant Name"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <input
                  type="text"
                  placeholder="Date (DD-MM-YYYY)"
                  value={photoDate}
                  onChange={(e) => setPhotoDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            )}
          </div>

          {errorMsg && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              {errorMsg}
            </p>
          )}
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between min-h-[430px] shadow-sm">
          {!sourceImg ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 border border-blue-200/70 text-blue-700 flex items-center justify-center mb-4">
                <ImageIcon className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold font-display text-slate-900">Ready for your passport photo</h4>
              <p className="text-sm text-slate-500 max-w-md mt-1.5 leading-relaxed">
                Choose an official exam preset and upload your photograph. You will inspect exact pixel dimensions and file KB size before downloading.
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-6 px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-xl hover:from-blue-800 hover:to-indigo-800 shadow-md shadow-blue-700/20 transition-all cursor-pointer"
              >
                Select Photo from Device
              </button>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Processed locally via HTML5 Canvas
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-slate-200 rounded-2xl p-3.5 bg-slate-50/60">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2.5">
                    <span className="font-semibold text-slate-700">Original</span>
                    <span className="font-mono tabular-nums">
                      {sourceImg.naturalWidth}×{sourceImg.naturalHeight} · {sourceFile ? formatBytes(sourceFile.size) : ''}
                    </span>
                  </div>
                  <div className="aspect-[4/5] bg-white border border-slate-200 rounded-xl flex items-center justify-center overflow-hidden p-2">
                    <img
                      src={sourcePreviewUrl}
                      alt="Original uploaded photograph"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                </div>

                <div className="border border-blue-200 rounded-2xl p-3.5 bg-gradient-to-b from-blue-50/50 to-white">
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-2.5">
                    <span className="font-bold text-blue-900">Resized Output</span>
                    <span className="font-mono tabular-nums text-blue-700 font-semibold">
                      {result
                        ? `${result.width}×${result.height} · ${formatBytes(result.sizeBytes)}`
                        : isProcessing
                          ? 'Processing...'
                          : ''}
                    </span>
                  </div>
                  <div className="aspect-[4/5] bg-white border border-slate-200 rounded-xl flex items-center justify-center overflow-hidden p-2">
                    {result ? (
                      <img
                        src={result.dataUrl}
                        alt="Resized exam photograph preview"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <span className="text-xs text-slate-400">Rendering preview...</span>
                    )}
                  </div>
                </div>
              </div>

              {result && enableTargetKb && format !== 'image/png' && result.sizeBytes > targetMaxKb * 1024 && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5">
                  Note: Even at minimum JPEG quality, {result.width}×{result.height} px requires{' '}
                  {formatBytes(result.sizeBytes)}. Reduce pixel dimensions slightly if a strict limit under {targetMaxKb} KB is required.
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear Photo
                </button>
                <button
                  type="button"
                  disabled={!result || isProcessing}
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-700 rounded-xl hover:from-blue-800 hover:to-indigo-800 shadow-md shadow-blue-700/20 disabled:opacity-50 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Resized Photo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
