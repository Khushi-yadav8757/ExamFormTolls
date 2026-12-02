import React, { useEffect, useRef, useState } from 'react';
import {
  Crop,
  Download,
  FileImage,
  FileText,
  FlipHorizontal,
  Grid,
  Minimize2,
  RotateCw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { PhotoToolKey } from '../../types/routes';
import { getToolVisual } from '../ui/ToolVisuals';
import { PhotoResizerTool } from './PhotoResizerTool';
import { SignatureResizerTool } from './SignatureResizerTool';
import { ImageToPdfTool } from './ImageToPdfTool';
import {
  OutputFormat,
  ProcessedImageResult,
  compressImageSmart,
  convertImageFormat,
  cropAndTransformImage,
  formatBytes,
  generatePassportSheet,
  generatePdfFromImages,
  loadImageFromFile,
  validateImageFile,
} from '../../utils/imageProcessing';

interface PhotoToolsSuiteProps {
  activeTool: PhotoToolKey;
  onSelectTool: (tool: PhotoToolKey) => void;
}

const PHOTO_TOOL_TABS: { id: PhotoToolKey; visualId: string; label: string; subtitle: string }[] = [
  {
    id: 'photo-resizer',
    visualId: 'photo-resizer',
    label: 'Photo Resizer',
    subtitle: 'Exact pixel dimensions & target KB limits for UPSC, SSC, NTA, IBPS & RRB.',
  },
  {
    id: 'signature-resizer',
    visualId: 'signature-resizer',
    label: 'Signature Resizer',
    subtitle: 'Auto-crop whitespace, brighten paper background, and format signature scans.',
  },
  {
    id: 'image-compressor',
    visualId: 'image-compressor',
    label: 'Image Compressor',
    subtitle: 'Reduce photo and certificate size under strict 50 KB / 100 KB / 200 KB limits.',
  },
  {
    id: 'image-cropper',
    visualId: 'image-cropper',
    label: 'Image Cropper',
    subtitle: 'Visual region cropping, 90° rotation, horizontal flip, and clean export.',
  },
  {
    id: 'jpg-to-png',
    visualId: 'jpg-to-png',
    label: 'JPG to PNG',
    subtitle: 'Lossless conversion from JPG/JPEG scans to clean PNG locally in browser.',
  },
  {
    id: 'png-to-jpg',
    visualId: 'png-to-jpg',
    label: 'PNG to JPG',
    subtitle: 'Flatten transparent PNGs with custom background fill and JPG quality slider.',
  },
  {
    id: 'image-to-pdf',
    visualId: 'image-to-pdf',
    label: 'Image to PDF',
    subtitle: 'Arrange multiple marksheets or photos into one A4 or fitted PDF file.',
  },
  {
    id: 'passport-photo-maker',
    visualId: 'passport-photo-maker',
    label: 'Passport Photo Maker',
    subtitle: 'Generate printable 4×6 or A4 sheets with 6, 12, or 20 copies and cut guides.',
  },
];

export const PhotoToolsSuite: React.FC<PhotoToolsSuiteProps> = ({ activeTool, onSelectTool }) => {
  const activeTab = PHOTO_TOOL_TABS.find((t) => t.id === activeTool) || PHOTO_TOOL_TABS[0];
  const activeVisual = getToolVisual(activeTab.visualId);

  return (
    <div className="space-y-6">
      {/* Compact SaaS Tool Switcher */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        {PHOTO_TOOL_TABS.map((tab) => {
          const vis = getToolVisual(tab.visualId);
          const isActive = activeTool === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTool(tab.id)}
              className={`group p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                isActive
                  ? 'bg-gradient-to-b from-blue-50 to-white border-blue-500 ring-2 ring-blue-500/15 shadow-md shadow-blue-900/10'
                  : 'bg-white border-slate-200/90 hover:border-blue-300 hover:-translate-y-0.5 hover:shadow-md'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${vis.gradientClass} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}
              >
                {vis.icon}
              </div>
              <span
                className={`text-xs font-bold leading-snug ${
                  isActive ? 'text-blue-900' : 'text-slate-800 group-hover:text-blue-800'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Workbench Card */}
      <div className="bg-white border border-slate-200/90 rounded-[24px] shadow-xl shadow-slate-900/[0.04] overflow-hidden">
        <div className="px-5 sm:px-7 py-4 sm:py-5 bg-gradient-to-r from-slate-50 via-white to-blue-50/40 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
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
            On-Device Processing
          </span>
        </div>

        <div className="p-5 sm:p-7">
          {activeTool === 'photo-resizer' && <PhotoResizerTool />}
          {activeTool === 'signature-resizer' && <SignatureResizerTool />}
          {activeTool === 'image-compressor' && <ImageCompressorPanel />}
          {activeTool === 'image-cropper' && <ImageCropperPanel />}
          {activeTool === 'jpg-to-png' && <FormatConverterPanel mode="jpg-to-png" />}
          {activeTool === 'png-to-jpg' && <FormatConverterPanel mode="png-to-jpg" />}
          {activeTool === 'image-to-pdf' && <ImageToPdfTool />}
          {activeTool === 'passport-photo-maker' && <PassportMakerPanel />}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 3. Image Compressor ---------------- */
const ImageCompressorPanel: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [maxDimension, setMaxDimension] = useState<number>(1600);
  const [format, setFormat] = useState<OutputFormat>('image/jpeg');
  const [useTargetKb, setUseTargetKb] = useState<boolean>(true);
  const [targetMaxKb, setTargetMaxKb] = useState<number>(80);
  const [quality, setQuality] = useState<number>(0.75);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    const err = validateImageFile(f);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    try {
      const loaded = await loadImageFromFile(f);
      setFile(f);
      setImg(loaded);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode image.');
    }
  };

  useEffect(() => {
    if (!img) {
      setResult(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const res = await compressImageSmart({
          img,
          maxDimension,
          format,
          quality,
          targetMaxKb: useTargetKb ? targetMaxKb : null,
        });
        if (!cancelled) setResult(res);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Compression failed.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 80);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [img, maxDimension, format, quality, useTargetKb, targetMaxKb]);

  const savedPercent =
    file && result && file.size > 0
      ? Math.max(0, Math.round(((file.size - result.sizeBytes) / file.size) * 100))
      : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 space-y-4">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="group w-full border-2 border-dashed border-sky-300/90 bg-white rounded-2xl p-6 text-center hover:border-blue-500 hover:bg-sky-50/30 transition-all cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-sm font-bold text-slate-900">
            {file ? file.name : 'Select Image to Compress'}
          </p>
          <p className="text-xs text-slate-500 mt-1">JPG, PNG, or WebP up to 25 MB</p>
        </button>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="comp-max-dim" className="block text-xs font-semibold text-slate-700 mb-1">
              Max Width / Height (px)
            </label>
            <select
              id="comp-max-dim"
              value={maxDimension}
              onChange={(e) => setMaxDimension(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value={0}>Keep Original Pixels</option>
              <option value={800}>800 px</option>
              <option value={1200}>1200 px</option>
              <option value={1600}>1600 px</option>
              <option value={2400}>2400 px</option>
            </select>
          </div>
          <div>
            <label htmlFor="comp-format" className="block text-xs font-semibold text-slate-700 mb-1">
              Output Format
            </label>
            <select
              id="comp-format"
              value={format}
              onChange={(e) => setFormat(e.target.value as OutputFormat)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="image/jpeg">JPG (Smallest)</option>
              <option value="image/webp">WebP</option>
              <option value="image/png">PNG</option>
            </select>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={useTargetKb}
            disabled={format === 'image/png'}
            onChange={(e) => setUseTargetKb(e.target.checked)}
            className="rounded border-slate-300 text-blue-700"
          />
          Auto-compress under target KB
        </label>

        {useTargetKb && format !== 'image/png' ? (
          <div>
            <label htmlFor="comp-kb" className="block text-xs font-semibold text-slate-700 mb-1">
              Target Maximum Size (KB)
            </label>
            <input
              id="comp-kb"
              type="number"
              min={10}
              max={5000}
              value={targetMaxKb}
              onChange={(e) => setTargetMaxKb(Math.max(10, Number(e.target.value) || 10))}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        ) : format !== 'image/png' ? (
          <div>
            <div className="flex justify-between text-xs text-slate-600 mb-1">
              <span>Compression Quality</span>
              <span className="font-mono tabular-nums font-semibold">{Math.round(quality * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={0.98}
              step={0.02}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </div>
        ) : null}

        {error && (
          <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 min-h-[360px] flex flex-col justify-between shadow-sm">
        {!result ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-100 border border-blue-200/70 flex items-center justify-center mb-3">
              <Minimize2 className="w-7 h-7 text-blue-700" />
            </div>
            <p className="text-base font-bold font-display text-slate-900">Upload an image to compress locally</p>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Ideal for reducing certificate scans below 100 KB or 200 KB without losing readability.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-3 text-center bg-slate-50/90 border border-slate-200/80 rounded-2xl p-3.5">
              <div>
                <p className="text-xs text-slate-500 font-medium">Original</p>
                <p className="text-sm font-mono font-bold text-slate-900 tabular-nums mt-0.5">
                  {file ? formatBytes(file.size) : ''}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Compressed</p>
                <p className="text-sm font-mono font-bold text-blue-700 tabular-nums mt-0.5">
                  {loading ? '...' : formatBytes(result.sizeBytes)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Saved</p>
                <p className="text-sm font-mono font-bold text-emerald-700 tabular-nums mt-0.5">
                  {savedPercent}%
                </p>
              </div>
            </div>

            <div className="h-56 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-center p-3 overflow-hidden">
              <img src={result.dataUrl} alt="Compressed preview" className="max-h-full max-w-full object-contain rounded-lg" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/80">
              <span className="text-xs font-mono font-medium text-slate-500 tabular-nums">
                {result.width} × {result.height} px
              </span>
              <a
                href={result.dataUrl}
                download={`compressed-${file?.name.replace(/\.[^.]+$/, '') || 'image'}.${
                  format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg'
                }`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-md shadow-blue-700/20 hover:from-blue-800 hover:to-indigo-700 transition-all"
              >
                <Download className="w-4 h-4" />
                Download Compressed Image
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- 4. Image Cropper ---------------- */
const ImageCropperPanel: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const [cropX, setCropX] = useState<number>(10);
  const [cropY, setCropY] = useState<number>(10);
  const [cropW, setCropW] = useState<number>(80);
  const [cropH, setCropH] = useState<number>(80);
  const [rotateDeg, setRotateDeg] = useState<0 | 90 | 180 | 270>(0);
  const [flipH, setFlipH] = useState<boolean>(false);
  const [format, setFormat] = useState<OutputFormat>('image/jpeg');
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [error, setError] = useState<string>('');

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    const err = validateImageFile(f);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    try {
      const loaded = await loadImageFromFile(f);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setFile(f);
      setImg(loaded);
      setPreviewUrl(URL.createObjectURL(f));
      setResult(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to load image.');
    }
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const applyAspectPreset = (preset: 'free' | 'square' | 'passport' | 'signature') => {
    if (preset === 'square') {
      setCropX(15);
      setCropY(15);
      setCropW(70);
      setCropH(70);
    } else if (preset === 'passport') {
      setCropX(18);
      setCropY(8);
      setCropW(64);
      setCropH(82);
    } else if (preset === 'signature') {
      setCropX(8);
      setCropY(30);
      setCropW(84);
      setCropH(36);
    } else {
      setCropX(0);
      setCropY(0);
      setCropW(100);
      setCropH(100);
    }
  };

  const runCrop = async () => {
    if (!img) return;
    setError('');
    try {
      const res = await cropAndTransformImage({
        img,
        cropXPercent: cropX,
        cropYPercent: cropY,
        cropWPercent: cropW,
        cropHPercent: cropH,
        rotateDeg,
        flipHorizontal: flipH,
        format,
        quality: 0.92,
      });
      setResult(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Crop failed.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 space-y-4">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="group w-full border-2 border-dashed border-indigo-300/90 bg-white rounded-2xl p-5 text-center hover:border-indigo-500 hover:bg-indigo-50/30 transition-all cursor-pointer"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20 flex items-center justify-center mx-auto mb-2.5 group-hover:scale-105 transition-transform">
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-sm font-bold text-slate-900">
            {file ? file.name : 'Upload Image to Crop'}
          </p>
        </button>

        <div>
          <span className="block text-xs font-semibold text-slate-700 mb-1.5">Quick Crop Regions</span>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'free', label: 'Full (100%)' },
                { id: 'passport', label: 'Passport Region' },
                { id: 'signature', label: 'Signature Strip' },
                { id: 'square', label: 'Centered Box' },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyAspectPreset(p.id)}
                className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg hover:border-indigo-400 hover:text-indigo-700 transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 text-xs bg-white border border-slate-200/80 rounded-xl p-3.5">
          <div>
            <div className="flex justify-between text-slate-600 mb-1">
              <span>Left Offset (%)</span>
              <span className="font-mono font-semibold tabular-nums">{cropX}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={85}
              value={cropX}
              onChange={(e) => {
                const v = Number(e.target.value);
                setCropX(v);
                if (v + cropW > 100) setCropW(100 - v);
              }}
              className="w-full accent-indigo-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-slate-600 mb-1">
              <span>Top Offset (%)</span>
              <span className="font-mono font-semibold tabular-nums">{cropY}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={85}
              value={cropY}
              onChange={(e) => {
                const v = Number(e.target.value);
                setCropY(v);
                if (v + cropH > 100) setCropH(100 - v);
              }}
              className="w-full accent-indigo-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-slate-600 mb-1">
              <span>Crop Width (%)</span>
              <span className="font-mono font-semibold tabular-nums">{cropW}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={100 - cropX}
              value={cropW}
              onChange={(e) => setCropW(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-slate-600 mb-1">
              <span>Crop Height (%)</span>
              <span className="font-mono font-semibold tabular-nums">{cropH}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={100 - cropY}
              value={cropH}
              onChange={(e) => setCropH(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80">
          <button
            type="button"
            onClick={() => setRotateDeg((d) => (((d + 90) % 360) as 0 | 90 | 180 | 270))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            Rotate ({rotateDeg}°)
          </button>
          <button
            type="button"
            onClick={() => setFlipH((f) => !f)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border rounded-xl cursor-pointer ${
              flipH ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            <FlipHorizontal className="w-3.5 h-3.5" />
            Flip
          </button>
          <select
            aria-label="Cropped format"
            value={format}
            onChange={(e) => setFormat(e.target.value as OutputFormat)}
            className="px-2.5 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-xl"
          >
            <option value="image/jpeg">JPG</option>
            <option value="image/png">PNG</option>
          </select>
        </div>

        <button
          type="button"
          disabled={!img}
          onClick={runCrop}
          className="w-full py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-md shadow-indigo-600/20 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-40 cursor-pointer"
        >
          Apply Crop &amp; Preview
        </button>

        {error && <p className="text-xs text-red-700">{error}</p>}
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 space-y-4 min-h-[360px] shadow-sm">
        {!img ? (
          <div className="h-72 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-100 border border-indigo-200/70 flex items-center justify-center mb-3">
              <Crop className="w-7 h-7 text-indigo-700" />
            </div>
            <p className="text-base font-bold font-display text-slate-900">Upload an image to crop or rotate</p>
            <p className="text-xs text-slate-500 mt-1">Adjust crop bounds visually and export cleanly.</p>
          </div>
        ) : (
          <>
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2">
                Crop Frame Guide ({cropW}% × {cropH}%)
              </p>
              <div className="relative inline-block max-w-full border border-slate-200 rounded-xl overflow-hidden bg-slate-100">
                <img
                  src={previewUrl}
                  alt="Crop guide preview"
                  style={{
                    transform: `rotate(${rotateDeg}deg) scaleX(${flipH ? -1 : 1})`,
                  }}
                  className="max-h-64 w-auto block transition-transform"
                />
                <div
                  className="absolute border-2 border-indigo-500 bg-indigo-500/15 pointer-events-none"
                  style={{
                    left: `${cropX}%`,
                    top: `${cropY}%`,
                    width: `${cropW}%`,
                    height: `${cropH}%`,
                  }}
                />
              </div>
            </div>

            {result && (
              <div className="pt-4 border-t border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">Cropped Output</span>
                  <span className="font-mono font-semibold text-indigo-700 tabular-nums">
                    {result.width} × {result.height} px · {formatBytes(result.sizeBytes)}
                  </span>
                </div>
                <img
                  src={result.dataUrl}
                  alt="Cropped result"
                  className="max-h-48 border border-slate-200 rounded-xl bg-slate-50 p-1"
                />
                <a
                  href={result.dataUrl}
                  download={`cropped-${file?.name.replace(/\.[^.]+$/, '') || 'image'}.${
                    format === 'image/png' ? 'png' : 'jpg'
                  }`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-md hover:from-blue-800 hover:to-indigo-700"
                >
                  <Download className="w-4 h-4" />
                  Download Cropped Image
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

/* ---------------- 5 & 6. JPG <-> PNG Converter ---------------- */
const FormatConverterPanel: React.FC<{ mode: 'jpg-to-png' | 'png-to-jpg' }> = ({ mode }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [bgColor, setBgColor] = useState<string>('#ffffff');
  const [quality, setQuality] = useState<number>(0.92);
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [error, setError] = useState<string>('');

  const targetFormat = mode === 'jpg-to-png' ? 'image/png' : 'image/jpeg';

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    const err = validateImageFile(f);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    try {
      const loaded = await loadImageFromFile(f);
      setFile(f);
      setImg(loaded);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode image.');
    }
  };

  useEffect(() => {
    if (!img) {
      setResult(null);
      return;
    }
    let cancelled = false;
    convertImageFormat({
      img,
      targetFormat,
      backgroundColor: bgColor,
      quality,
    })
      .then((res) => {
        if (!cancelled) setResult(res);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Conversion failed.');
      });
    return () => {
      cancelled = true;
    };
  }, [img, targetFormat, bgColor, quality]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 space-y-4">
        <input
          ref={inputRef}
          type="file"
          accept={mode === 'jpg-to-png' ? 'image/jpeg,image/webp' : 'image/png,image/webp'}
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="group w-full border-2 border-dashed border-cyan-300/90 bg-white rounded-2xl p-6 text-center hover:border-blue-500 hover:bg-cyan-50/30 transition-all cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-sm font-bold text-slate-900">
            {file ? file.name : mode === 'jpg-to-png' ? 'Select JPG / JPEG Image' : 'Select PNG Image'}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Converts instantly to {mode === 'jpg-to-png' ? 'PNG' : 'JPG'} in your browser
          </p>
        </button>

        {mode === 'png-to-jpg' && (
          <div className="space-y-3 bg-white border border-slate-200/80 rounded-xl p-4">
            <div>
              <label htmlFor="png-bg-color" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Background Fill (for transparent PNGs)
              </label>
              <div className="flex items-center gap-2.5">
                <input
                  id="png-bg-color"
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-9 w-12 rounded-lg border border-slate-200 bg-white cursor-pointer"
                />
                <span className="text-xs font-mono font-medium text-slate-600">{bgColor}</span>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-600 mb-1">
                <span>JPG Quality</span>
                <span className="font-mono font-semibold tabular-nums">{Math.round(quality * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={1}
                step={0.02}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>
          </div>
        )}

        {error && <p className="text-xs text-red-700">{error}</p>}
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 min-h-[320px] flex flex-col justify-between shadow-sm">
        {!result ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-100 border border-cyan-200/70 flex items-center justify-center mb-3">
              <FileImage className="w-7 h-7 text-cyan-700" />
            </div>
            <p className="text-base font-bold font-display text-slate-900">
              {mode === 'jpg-to-png' ? 'JPG to PNG Converter' : 'PNG to JPG Converter'}
            </p>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Exam portals typically require JPG for photos/signatures and PNG for certain graphics.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="font-bold text-slate-900">
                Converted Output ({mode === 'jpg-to-png' ? 'PNG' : 'JPG'})
              </span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">
                {result.width} × {result.height} px · {formatBytes(result.sizeBytes)}
              </span>
            </div>
            <div className="h-52 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-center p-3 overflow-hidden">
              <img src={result.dataUrl} alt="Converted format preview" className="max-h-full max-w-full object-contain rounded-lg" />
            </div>
            <div className="flex justify-end">
              <a
                href={result.dataUrl}
                download={`${file?.name.replace(/\.[^.]+$/, '') || 'converted'}.${
                  mode === 'jpg-to-png' ? 'png' : 'jpg'
                }`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-md hover:from-blue-800 hover:to-indigo-700"
              >
                <Download className="w-4 h-4" />
                Download {mode === 'jpg-to-png' ? 'PNG' : 'JPG'}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- 8. Passport Photo Maker ---------------- */
const PassportMakerPanel: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [layout, setLayout] = useState<'single-35x45' | 'sheet-4x6-6' | 'sheet-a4-12' | 'sheet-a4-20'>('sheet-4x6-6');
  const [addNameDate, setAddNameDate] = useState<boolean>(false);
  const [applicantName, setApplicantName] = useState<string>('');
  const [photoDate, setPhotoDate] = useState<string>('02-12-2026');
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [error, setError] = useState<string>('');

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    const err = validateImageFile(f);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    try {
      const loaded = await loadImageFromFile(f);
      setFile(f);
      setImg(loaded);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to load image.');
    }
  };

  useEffect(() => {
    if (!img) {
      setResult(null);
      return;
    }
    let cancelled = false;
    generatePassportSheet({
      img,
      layout,
      borderColor: '#cbd5e1',
      addNameDate,
      applicantName,
      photoDate,
    })
      .then((res) => {
        if (!cancelled) setResult(res);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Sheet generation failed.');
      });
    return () => {
      cancelled = true;
    };
  }, [img, layout, addNameDate, applicantName, photoDate]);

  const downloadAsPdf = async () => {
    if (!result) return;
    const pdfFile = new File([result.blob], 'passport-sheet.jpg', { type: 'image/jpeg' });
    const pdfRes = await generatePdfFromImages({
      items: [{ file: pdfFile, name: 'passport-sheet.jpg' }],
      pageSize: layout === 'sheet-4x6-6' ? 'fit' : 'a4',
      orientation: 'auto',
      marginMm: 0,
      qualityPreset: 'high',
    });
    const url = URL.createObjectURL(pdfRes.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `passport-${layout}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 space-y-4">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="group w-full border-2 border-dashed border-amber-300/90 bg-white rounded-2xl p-6 text-center hover:border-amber-500 hover:bg-amber-50/30 transition-all cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-sm font-bold text-slate-900">
            {file ? file.name : 'Upload Portrait Photo'}
          </p>
          <p className="text-xs text-slate-500 mt-1">Builds standard 3.5×4.5 cm Indian passport copies</p>
        </button>

        <div>
          <label htmlFor="passport-layout" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Print / Digital Layout
          </label>
          <select
            id="passport-layout"
            value={layout}
            onChange={(e) => setLayout(e.target.value as typeof layout)}
            className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="sheet-4x6-6">4×6 Inch Sheet (6 Passport Photos)</option>
            <option value="sheet-a4-12">A4 Printable Sheet (12 Photos)</option>
            <option value="sheet-a4-20">A4 Printable Sheet (20 Photos)</option>
            <option value="single-35x45">Single 3.5 × 4.5 cm (413×531 px)</option>
          </select>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={addNameDate}
            onChange={(e) => setAddNameDate(e.target.checked)}
            className="rounded border-slate-300 text-blue-700"
          />
          Include Name &amp; Date of Photo Strip
        </label>

        {addNameDate && (
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              placeholder="Full Name"
              value={applicantName}
              onChange={(e) => setApplicantName(e.target.value)}
              className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
            />
            <input
              type="text"
              placeholder="Date"
              value={photoDate}
              onChange={(e) => setPhotoDate(e.target.value)}
              className="px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-xl"
            />
          </div>
        )}

        {error && <p className="text-xs text-red-700">{error}</p>}
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 min-h-[360px] flex flex-col justify-between shadow-sm">
        {!result ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-100 border border-amber-200/70 flex items-center justify-center mb-3">
              <Grid className="w-7 h-7 text-amber-700" />
            </div>
            <p className="text-base font-bold font-display text-slate-900">Printable Passport Photo Sheet Maker</p>
            <p className="text-xs text-slate-500 mt-1 max-w-md">
              Generate 6, 12, or 20 evenly spaced 3.5×4.5 cm passport copies with cut guides ready for home printing or photo labs.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="font-bold text-slate-900">Passport Sheet Preview</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">
                {result.width} × {result.height} px · {formatBytes(result.sizeBytes)}
              </span>
            </div>
            <div className="h-64 bg-slate-100/80 border border-slate-200/80 rounded-2xl flex items-center justify-center p-3 overflow-hidden">
              <img src={result.dataUrl} alt="Printable passport photo sheet" className="max-h-full max-w-full object-contain shadow-sm rounded" />
            </div>
            <div className="flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={downloadAsPdf}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Download Printable PDF
              </button>
              <a
                href={result.dataUrl}
                download={`passport-${layout}.jpg`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-md hover:from-blue-800 hover:to-indigo-700"
              >
                <Download className="w-4 h-4" />
                Download JPG
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
