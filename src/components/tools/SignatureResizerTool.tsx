import React, { useEffect, useRef, useState } from 'react';
import { Download, PenTool, RotateCcw, ShieldCheck, Upload } from 'lucide-react';
import {
  InkMode,
  OutputFormat,
  ProcessedImageResult,
  formatBytes,
  loadImageFromFile,
  processSignatureImage,
} from '../../utils/imageProcessing';

interface SignaturePreset {
  id: string;
  label: string;
  width: number;
  height: number;
  targetMaxKb: number;
  note: string;
}

const SIGNATURE_PRESETS: SignaturePreset[] = [
  {
    id: 'ssc-upsc',
    label: 'SSC / UPSC',
    width: 350,
    height: 150,
    targetMaxKb: 18,
    note: '350 × 150 px · Max 18 KB (10–20 KB range)',
  },
  {
    id: 'ibps-sbi',
    label: 'IBPS / SBI',
    width: 140,
    height: 60,
    targetMaxKb: 18,
    note: '140 × 60 px · Max 18 KB (10–20 KB range)',
  },
  {
    id: 'nta',
    label: 'NTA (NEET / JEE)',
    width: 280,
    height: 100,
    targetMaxKb: 28,
    note: '280 × 100 px · Max 28 KB (4–30 KB range)',
  },
  {
    id: 'rrb',
    label: 'RRB Railway',
    width: 280,
    height: 120,
    targetMaxKb: 35,
    note: '280 × 120 px · Max 35 KB (10–40 KB range)',
  },
];

export const SignatureResizerTool: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [sourcePreviewUrl, setSourcePreviewUrl] = useState<string>('');
  const [activePresetId, setActivePresetId] = useState<string>('ssc-upsc');

  const [width, setWidth] = useState<number>(350);
  const [height, setHeight] = useState<number>(150);
  const [format, setFormat] = useState<OutputFormat>('image/jpeg');
  const [enableTargetKb, setEnableTargetKb] = useState<boolean>(true);
  const [targetMaxKb, setTargetMaxKb] = useState<number>(18);

  const [cleanBackground, setCleanBackground] = useState<boolean>(true);
  const [threshold, setThreshold] = useState<number>(185);
  const [inkMode, setInkMode] = useState<InkMode>('black');
  const [autoCrop, setAutoCrop] = useState<boolean>(true);

  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a JPG, PNG, or WebP signature image.');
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
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load signature image.');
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
        const processed = await processSignatureImage({
          img: sourceImg,
          width,
          height,
          format,
          quality: 0.92,
          targetMaxKb: enableTargetKb ? targetMaxKb : null,
          cleanBackground,
          threshold,
          inkMode,
          autoCrop,
        });
        if (!cancelled) {
          setResult(processed);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : 'Failed to process signature.');
        }
      } finally {
        if (!cancelled) {
          setIsProcessing(false);
        }
      }
    }, 90);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    sourceImg,
    width,
    height,
    format,
    enableTargetKb,
    targetMaxKb,
    cleanBackground,
    threshold,
    inkMode,
    autoCrop,
  ]);

  const applyPreset = (preset: SignaturePreset) => {
    setActivePresetId(preset.id);
    setWidth(preset.width);
    setHeight(preset.height);
    setTargetMaxKb(preset.targetMaxKb);
    setEnableTargetKb(true);
    setFormat('image/jpeg');
  };

  const handleDownload = () => {
    if (!result) return;
    const ext = format === 'image/png' ? 'png' : 'jpg';
    const base = sourceFile?.name.replace(/\.[^.]+$/, '') || 'exam-signature';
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

  const activePreset = SIGNATURE_PRESETS.find((p) => p.id === activePresetId);

  return (
    <div className="space-y-6">
      <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-bold text-slate-700">Exam Signature Presets</span>
          {activePreset && (
            <span className="text-xs text-violet-700 font-mono font-medium tabular-nums">
              {activePreset.note}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {SIGNATURE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activePresetId === preset.id
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-transparent shadow-md shadow-violet-600/20'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-violet-300 hover:bg-violet-50/40'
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
                  ? 'border-violet-600 bg-violet-50/80'
                  : 'border-slate-300 bg-white hover:border-violet-500 hover:bg-violet-50/20'
              }`}
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md shadow-violet-600/20">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-slate-900">
                {sourceFile ? sourceFile.name : 'Upload Signature Scan or Photo'}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Sign on white paper, snap a photo, and clean shadows locally
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="sig-width" className="block text-xs font-semibold text-slate-700 mb-1">
                Width (px)
              </label>
              <input
                id="sig-width"
                type="number"
                min={40}
                max={3000}
                value={width}
                onChange={(e) => {
                  setActivePresetId('custom');
                  setWidth(Math.max(40, Math.min(3000, Number(e.target.value) || 40)));
                }}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label htmlFor="sig-height" className="block text-xs font-semibold text-slate-700 mb-1">
                Height (px)
              </label>
              <input
                id="sig-height"
                type="number"
                min={20}
                max={3000}
                value={height}
                onChange={(e) => {
                  setActivePresetId('custom');
                  setHeight(Math.max(20, Math.min(3000, Number(e.target.value) || 20)));
                }}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cleanBackground}
                  onChange={(e) => setCleanBackground(e.target.checked)}
                  className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                />
                Clean White Background
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoCrop}
                  onChange={(e) => setAutoCrop(e.target.checked)}
                  className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                />
                Auto-crop edges
              </label>
            </div>

            {cleanBackground && (
              <div>
                <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
                  <span>Paper Whiteness Threshold</span>
                  <span className="font-mono tabular-nums">{threshold}</span>
                </div>
                <input
                  type="range"
                  min={130}
                  max={235}
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  aria-label="Paper whiteness threshold"
                  className="w-full accent-violet-600"
                />
              </div>
            )}

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">Ink Color</span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'black', label: 'Crisp Black' },
                    { id: 'blue', label: 'Royal Blue' },
                    { id: 'original', label: 'Original' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setInkMode(mode.id)}
                    className={`px-2.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                      inkMode === mode.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200/80">
            <div>
              <label htmlFor="sig-format" className="block text-xs font-semibold text-slate-700 mb-1">
                Format
              </label>
              <select
                id="sig-format"
                value={format}
                onChange={(e) => setFormat(e.target.value as OutputFormat)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="image/jpeg">JPG / JPEG</option>
                <option value="image/png">PNG</option>
              </select>
            </div>
            <div>
              <label htmlFor="sig-max-kb" className="block text-xs font-semibold text-slate-700 mb-1">
                Max Size (KB)
              </label>
              <input
                id="sig-max-kb"
                type="number"
                min={4}
                max={500}
                disabled={!enableTargetKb || format === 'image/png'}
                value={targetMaxKb}
                onChange={(e) => setTargetMaxKb(Math.max(4, Number(e.target.value) || 4))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={enableTargetKb}
              disabled={format === 'image/png'}
              onChange={(e) => setEnableTargetKb(e.target.checked)}
              className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
            />
            Auto-compress below Max KB limit
          </label>

          {errorMsg && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              {errorMsg}
            </p>
          )}
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between min-h-[430px] shadow-sm">
          {!sourceImg ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-100 border border-violet-200/70 text-violet-700 flex items-center justify-center mb-4">
                <PenTool className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold font-display text-slate-900">Ready for your signature</h4>
              <p className="text-sm text-slate-500 max-w-md mt-1.5 leading-relaxed">
                Upload a photo of your signature on white paper. We automatically crop extra edges, whiten shadows, and fit strict 10–20 KB portal limits.
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-6 px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl hover:from-violet-700 hover:to-indigo-700 shadow-md shadow-violet-600/20 transition-all cursor-pointer"
              >
                Select Signature Image
              </button>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Processed locally in your browser
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-4">
                <div className="border border-slate-200 rounded-2xl p-3.5 bg-slate-50/60">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-slate-700">Original Upload</span>
                    <span className="font-mono tabular-nums">
                      {sourceImg.naturalWidth}×{sourceImg.naturalHeight} · {sourceFile ? formatBytes(sourceFile.size) : ''}
                    </span>
                  </div>
                  <div className="h-36 bg-white border border-slate-200 rounded-xl flex items-center justify-center overflow-hidden p-2">
                    <img
                      src={sourcePreviewUrl}
                      alt="Original signature scan"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                </div>

                <div className="border border-violet-200 rounded-2xl p-3.5 bg-gradient-to-b from-violet-50/50 to-white">
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                    <span className="font-bold text-violet-900">Cleaned &amp; Resized Signature</span>
                    <span className="font-mono tabular-nums text-violet-700 font-semibold">
                      {result
                        ? `${result.width}×${result.height} · ${formatBytes(result.sizeBytes)}`
                        : isProcessing
                          ? 'Processing...'
                          : ''}
                    </span>
                  </div>
                  <div className="h-36 bg-white border border-slate-200 rounded-xl flex items-center justify-center overflow-hidden p-3">
                    {result ? (
                      <img
                        src={result.dataUrl}
                        alt="Cleaned exam signature preview"
                        className="max-h-full max-w-full object-contain border border-slate-100"
                      />
                    ) : (
                      <span className="text-xs text-slate-400">Rendering preview...</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear Signature
                </button>
                <button
                  type="button"
                  disabled={!result || isProcessing}
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl hover:from-violet-700 hover:to-indigo-700 shadow-md shadow-violet-600/20 disabled:opacity-50 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Signature
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
