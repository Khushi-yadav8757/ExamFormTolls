export type OutputFormat = 'image/jpeg' | 'image/png' | 'image/webp';
export type FitMode = 'cover' | 'contain' | 'stretch';
export type InkMode = 'original' | 'black' | 'blue';
export type PdfPageSize = 'a4' | 'letter' | 'fit';
export type PdfOrientation = 'portrait' | 'landscape' | 'auto';
export type PdfQualityPreset = 'high' | 'balanced' | 'compact';

export interface ProcessedImageResult {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  sizeBytes: number;
  format: OutputFormat;
  qualityUsed: number;
}

export interface PdfGenerationInput {
  file: File;
  name: string;
}

export interface PdfGenerationResult {
  blob: Blob;
  sizeBytes: number;
  pageCount: number;
}

export const MAX_IMAGE_FILE_BYTES = 25 * 1024 * 1024; // 25 MB

export function validateImageFile(file: File): string | null {
  if (!file.type.startsWith('image/')) {
    return 'Unsupported file type. Please select a JPG, PNG, or WebP image.';
  }
  if (file.size > MAX_IMAGE_FILE_BYTES) {
    return `File "${file.name}" exceeds the 25 MB browser safety limit.`;
  }
  return null;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Could not decode the selected image file.'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  mime: OutputFormat,
  quality: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to encode image in browser.'));
          return;
        }
        resolve(blob);
      },
      mime,
      mime === 'image/png' ? undefined : quality,
    );
  });
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to create preview URL.'));
    reader.readAsDataURL(blob);
  });
}

function drawFittedImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  targetW: number,
  targetH: number,
  fitMode: FitMode,
  bgColor = '#ffffff',
) {
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, targetW, targetH);

  const srcW = img.naturalWidth || img.width;
  const srcH = img.naturalHeight || img.height;

  if (fitMode === 'stretch') {
    ctx.drawImage(img, 0, 0, targetW, targetH);
    return;
  }

  const srcRatio = srcW / srcH;
  const dstRatio = targetW / targetH;

  if (fitMode === 'cover') {
    let sx = 0;
    let sy = 0;
    let sw = srcW;
    let sh = srcH;
    if (srcRatio > dstRatio) {
      sw = srcH * dstRatio;
      sx = (srcW - sw) / 2;
    } else {
      sh = srcW / dstRatio;
      sy = (srcH - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
  } else {
    let dw = targetW;
    let dh = targetH;
    let dx = 0;
    let dy = 0;
    if (srcRatio > dstRatio) {
      dh = targetW / srcRatio;
      dy = (targetH - dh) / 2;
    } else {
      dw = targetH * srcRatio;
      dx = (targetW - dw) / 2;
    }
    ctx.drawImage(img, 0, 0, srcW, srcH, dx, dy, dw, dh);
  }
}

export async function encodeWithTargetKb(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
  initialQuality: number,
  targetMaxKb: number | null,
): Promise<{ blob: Blob; qualityUsed: number }> {
  if (!targetMaxKb || targetMaxKb <= 0 || format === 'image/png') {
    const blob = await canvasToBlob(canvas, format, initialQuality);
    return { blob, qualityUsed: initialQuality };
  }

  const targetBytes = targetMaxKb * 1024;
  const firstBlob = await canvasToBlob(canvas, format, initialQuality);
  if (firstBlob.size <= targetBytes) {
    return { blob: firstBlob, qualityUsed: initialQuality };
  }

  let low = 0.08;
  let high = initialQuality;
  let bestQuality = low;
  let candidateUnderLimit: Blob | null = null;

  for (let i = 0; i < 9; i++) {
    const mid = (low + high) / 2;
    const blob = await canvasToBlob(canvas, format, mid);
    if (blob.size <= targetBytes) {
      candidateUnderLimit = blob;
      bestQuality = mid;
      low = mid;
    } else {
      high = mid;
    }
  }

  if (candidateUnderLimit) {
    return { blob: candidateUnderLimit, qualityUsed: Number(bestQuality.toFixed(2)) };
  }

  const minBlob = await canvasToBlob(canvas, format, 0.06);
  return { blob: minBlob, qualityUsed: 0.06 };
}

export async function processPhotoImage(options: {
  img: HTMLImageElement;
  width: number;
  height: number;
  format: OutputFormat;
  fitMode: FitMode;
  quality: number;
  targetMaxKb: number | null;
  addNameDateStamp: boolean;
  applicantName: string;
  photoDate: string;
}): Promise<ProcessedImageResult> {
  const {
    img,
    width,
    height,
    format,
    fitMode,
    quality,
    targetMaxKb,
    addNameDateStamp,
    applicantName,
    photoDate,
  } = options;

  const safeW = Math.max(40, Math.min(4000, Math.round(width)));
  const safeH = Math.max(40, Math.min(4000, Math.round(height)));

  const canvas = document.createElement('canvas');
  canvas.width = safeW;
  canvas.height = safeH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is unavailable.');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const hasStamp =
    addNameDateStamp && (applicantName.trim().length > 0 || photoDate.trim().length > 0);
  const stripHeight = hasStamp ? Math.max(30, Math.round(safeH * 0.16)) : 0;
  const photoAreaH = safeH - stripHeight;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, safeW, safeH);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, safeW, photoAreaH);
  ctx.clip();
  drawFittedImage(ctx, img, safeW, photoAreaH, fitMode, '#ffffff');
  ctx.restore();

  if (hasStamp) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, photoAreaH, safeW, stripHeight);

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, photoAreaH + 0.5);
    ctx.lineTo(safeW, photoAreaH + 0.5);
    ctx.stroke();

    const nameText = applicantName.trim().toUpperCase();
    const dateText = photoDate.trim();
    const lines = [nameText, dateText].filter(Boolean);
    const fontSize = Math.max(
      9,
      Math.min(18, Math.floor(stripHeight / (lines.length === 2 ? 2.5 : 1.7))),
    );

    ctx.fillStyle = '#0f172a';
    ctx.font = `700 ${fontSize}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (lines.length === 2) {
      ctx.fillText(lines[0], safeW / 2, photoAreaH + stripHeight * 0.34, safeW - 12);
      ctx.font = `600 ${Math.max(8, fontSize - 1)}px sans-serif`;
      ctx.fillText(`DOP: ${lines[1]}`, safeW / 2, photoAreaH + stripHeight * 0.72, safeW - 12);
    } else if (lines.length === 1) {
      ctx.fillText(lines[0], safeW / 2, photoAreaH + stripHeight / 2, safeW - 12);
    }
  }

  const { blob, qualityUsed } = await encodeWithTargetKb(canvas, format, quality, targetMaxKb);
  const dataUrl = await blobToDataUrl(blob);

  return {
    blob,
    dataUrl,
    width: safeW,
    height: safeH,
    sizeBytes: blob.size,
    format,
    qualityUsed,
  };
}

export async function processSignatureImage(options: {
  img: HTMLImageElement;
  width: number;
  height: number;
  format: OutputFormat;
  quality: number;
  targetMaxKb: number | null;
  cleanBackground: boolean;
  threshold: number;
  inkMode: InkMode;
  autoCrop: boolean;
}): Promise<ProcessedImageResult> {
  const {
    img,
    width,
    height,
    format,
    quality,
    targetMaxKb,
    cleanBackground,
    threshold,
    inkMode,
    autoCrop,
  } = options;

  const srcW = img.naturalWidth || img.width;
  const srcH = img.naturalHeight || img.height;

  const workCanvas = document.createElement('canvas');
  workCanvas.width = srcW;
  workCanvas.height = srcH;
  const wCtx = workCanvas.getContext('2d');
  if (!wCtx) throw new Error('Canvas 2D context is unavailable.');

  wCtx.fillStyle = '#ffffff';
  wCtx.fillRect(0, 0, srcW, srcH);
  wCtx.drawImage(img, 0, 0, srcW, srcH);

  let minX = 0;
  let minY = 0;
  let maxX = srcW - 1;
  let maxY = srcH - 1;

  if (cleanBackground || autoCrop || inkMode !== 'original') {
    const imgData = wCtx.getImageData(0, 0, srcW, srcH);
    const d = imgData.data;

    let cropMinX = srcW;
    let cropMinY = srcH;
    let cropMaxX = 0;
    let cropMaxY = 0;
    let foundInk = false;

    for (let y = 0; y < srcH; y++) {
      for (let x = 0; x < srcW; x++) {
        const idx = (y * srcW + x) * 4;
        const r = d[idx];
        const g = d[idx + 1];
        const b = d[idx + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;

        const isBackground = lum > threshold;
        if (!isBackground) {
          foundInk = true;
          if (x < cropMinX) cropMinX = x;
          if (y < cropMinY) cropMinY = y;
          if (x > cropMaxX) cropMaxX = x;
          if (y > cropMaxY) cropMaxY = y;
        }

        if (cleanBackground) {
          if (isBackground) {
            d[idx] = 255;
            d[idx + 1] = 255;
            d[idx + 2] = 255;
          } else if (inkMode === 'black') {
            const darkness = Math.max(0, Math.min(255, Math.round((lum / threshold) * 90)));
            d[idx] = darkness;
            d[idx + 1] = darkness;
            d[idx + 2] = darkness;
          } else if (inkMode === 'blue') {
            const factor = lum / threshold;
            d[idx] = Math.round(12 + factor * 30);
            d[idx + 1] = Math.round(45 + factor * 55);
            d[idx + 2] = Math.round(145 + factor * 65);
          } else {
            d[idx] = Math.max(0, Math.round(r * 0.85));
            d[idx + 1] = Math.max(0, Math.round(g * 0.85));
            d[idx + 2] = Math.max(0, Math.round(b * 0.85));
          }
        } else if (inkMode === 'black' && !isBackground) {
          const gray = Math.round(lum * 0.7);
          d[idx] = gray;
          d[idx + 1] = gray;
          d[idx + 2] = gray;
        } else if (inkMode === 'blue' && !isBackground) {
          d[idx] = 18;
          d[idx + 1] = 58;
          d[idx + 2] = 165;
        }
      }
    }

    wCtx.putImageData(imgData, 0, 0);

    if (autoCrop && foundInk) {
      const pad = Math.max(6, Math.round(Math.min(srcW, srcH) * 0.03));
      minX = Math.max(0, cropMinX - pad);
      minY = Math.max(0, cropMinY - pad);
      maxX = Math.min(srcW - 1, cropMaxX + pad);
      maxY = Math.min(srcH - 1, cropMaxY + pad);
    }
  }

  const cropW = Math.max(1, maxX - minX + 1);
  const cropH = Math.max(1, maxY - minY + 1);

  const safeW = Math.max(40, Math.min(3000, Math.round(width)));
  const safeH = Math.max(20, Math.min(3000, Math.round(height)));

  const outCanvas = document.createElement('canvas');
  outCanvas.width = safeW;
  outCanvas.height = safeH;
  const oCtx = outCanvas.getContext('2d');
  if (!oCtx) throw new Error('Canvas 2D context is unavailable.');

  oCtx.imageSmoothingEnabled = true;
  oCtx.imageSmoothingQuality = 'high';
  oCtx.fillStyle = '#ffffff';
  oCtx.fillRect(0, 0, safeW, safeH);

  const innerW = safeW * 0.94;
  const innerH = safeH * 0.9;
  const cropRatio = cropW / cropH;
  const targetRatio = innerW / innerH;

  let dw = innerW;
  let dh = innerH;
  if (cropRatio > targetRatio) {
    dh = innerW / cropRatio;
  } else {
    dw = innerH * cropRatio;
  }
  const dx = (safeW - dw) / 2;
  const dy = (safeH - dh) / 2;

  oCtx.drawImage(workCanvas, minX, minY, cropW, cropH, dx, dy, dw, dh);

  const { blob, qualityUsed } = await encodeWithTargetKb(outCanvas, format, quality, targetMaxKb);
  const dataUrl = await blobToDataUrl(blob);

  return {
    blob,
    dataUrl,
    width: safeW,
    height: safeH,
    sizeBytes: blob.size,
    format,
    qualityUsed,
  };
}

export async function compressImageSmart(options: {
  img: HTMLImageElement;
  maxDimension: number;
  format: OutputFormat;
  quality: number;
  targetMaxKb: number | null;
}): Promise<ProcessedImageResult> {
  const { img, maxDimension, format, quality, targetMaxKb } = options;
  const srcW = img.naturalWidth || img.width;
  const srcH = img.naturalHeight || img.height;

  const scale = maxDimension > 0 ? Math.min(1, maxDimension / Math.max(srcW, srcH)) : 1;
  const outW = Math.max(1, Math.round(srcW * scale));
  const outH = Math.max(1, Math.round(srcH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  if (format === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, outW, outH);
  }
  ctx.drawImage(img, 0, 0, outW, outH);

  const { blob, qualityUsed } = await encodeWithTargetKb(canvas, format, quality, targetMaxKb);
  const dataUrl = await blobToDataUrl(blob);

  return {
    blob,
    dataUrl,
    width: outW,
    height: outH,
    sizeBytes: blob.size,
    format,
    qualityUsed,
  };
}

export async function cropAndTransformImage(options: {
  img: HTMLImageElement;
  cropXPercent: number;
  cropYPercent: number;
  cropWPercent: number;
  cropHPercent: number;
  rotateDeg: 0 | 90 | 180 | 270;
  flipHorizontal: boolean;
  format: OutputFormat;
  quality: number;
}): Promise<ProcessedImageResult> {
  const {
    img,
    cropXPercent,
    cropYPercent,
    cropWPercent,
    cropHPercent,
    rotateDeg,
    flipHorizontal,
    format,
    quality,
  } = options;

  const naturalW = img.naturalWidth || img.width;
  const naturalH = img.naturalHeight || img.height;

  // Apply rotation + flip first onto a base canvas
  const rotatedSwap = rotateDeg === 90 || rotateDeg === 270;
  const baseW = rotatedSwap ? naturalH : naturalW;
  const baseH = rotatedSwap ? naturalW : naturalH;

  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = baseW;
  baseCanvas.height = baseH;
  const bCtx = baseCanvas.getContext('2d');
  if (!bCtx) throw new Error('Canvas 2D context unavailable.');

  bCtx.translate(baseW / 2, baseH / 2);
  bCtx.rotate((rotateDeg * Math.PI) / 180);
  bCtx.scale(flipHorizontal ? -1 : 1, 1);
  bCtx.drawImage(img, -naturalW / 2, -naturalH / 2);

  const sx = Math.max(0, Math.round((cropXPercent / 100) * baseW));
  const sy = Math.max(0, Math.round((cropYPercent / 100) * baseH));
  const sw = Math.max(10, Math.min(baseW - sx, Math.round((cropWPercent / 100) * baseW)));
  const sh = Math.max(10, Math.min(baseH - sy, Math.round((cropHPercent / 100) * baseH)));

  const outCanvas = document.createElement('canvas');
  outCanvas.width = sw;
  outCanvas.height = sh;
  const oCtx = outCanvas.getContext('2d');
  if (!oCtx) throw new Error('Canvas 2D context unavailable.');

  if (format === 'image/jpeg') {
    oCtx.fillStyle = '#ffffff';
    oCtx.fillRect(0, 0, sw, sh);
  }
  oCtx.drawImage(baseCanvas, sx, sy, sw, sh, 0, 0, sw, sh);

  const blob = await canvasToBlob(outCanvas, format, quality);
  const dataUrl = await blobToDataUrl(blob);

  return {
    blob,
    dataUrl,
    width: sw,
    height: sh,
    sizeBytes: blob.size,
    format,
    qualityUsed: quality,
  };
}

export async function convertImageFormat(options: {
  img: HTMLImageElement;
  targetFormat: 'image/png' | 'image/jpeg';
  backgroundColor: string;
  quality: number;
}): Promise<ProcessedImageResult> {
  const { img, targetFormat, backgroundColor, quality } = options;
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  if (targetFormat === 'image/jpeg') {
    ctx.fillStyle = backgroundColor || '#ffffff';
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(img, 0, 0, w, h);

  const blob = await canvasToBlob(canvas, targetFormat, quality);
  const dataUrl = await blobToDataUrl(blob);
  return {
    blob,
    dataUrl,
    width: w,
    height: h,
    sizeBytes: blob.size,
    format: targetFormat,
    qualityUsed: quality,
  };
}

export async function generatePassportSheet(options: {
  img: HTMLImageElement;
  layout: 'single-35x45' | 'sheet-4x6-6' | 'sheet-a4-12' | 'sheet-a4-20';
  borderColor: string;
  addNameDate: boolean;
  applicantName: string;
  photoDate: string;
}): Promise<ProcessedImageResult> {
  const { img, layout, borderColor, addNameDate, applicantName, photoDate } = options;

  // First render one crisp 300-DPI 3.5cm x 4.5cm passport tile (413 x 531 px)
  const tileResult = await processPhotoImage({
    img,
    width: 413,
    height: 531,
    format: 'image/jpeg',
    fitMode: 'cover',
    quality: 0.95,
    targetMaxKb: null,
    addNameDateStamp: addNameDate,
    applicantName,
    photoDate,
  });

  if (layout === 'single-35x45') {
    return tileResult;
  }

  const tileImg = await new Promise<HTMLImageElement>((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = () => reject(new Error('Failed to build passport tile.'));
    i.src = tileResult.dataUrl;
  });

  // 300 DPI sheet dimensions
  let sheetW = 1800; // 6x4 inch landscape at 300 DPI
  let sheetH = 1200;
  let cols = 3;
  let rows = 2;

  if (layout === 'sheet-a4-12') {
    // A4 portrait at 200 DPI (1654 x 2339) -> 3 cols x 4 rows
    sheetW = 1654;
    sheetH = 2339;
    cols = 3;
    rows = 4;
  } else if (layout === 'sheet-a4-20') {
    sheetW = 1654;
    sheetH = 2339;
    cols = 4;
    rows = 5;
  }

  const canvas = document.createElement('canvas');
  canvas.width = sheetW;
  canvas.height = sheetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, sheetW, sheetH);

  const gap = layout === 'sheet-4x6-6' ? 38 : 34;
  const maxTileW = Math.floor((sheetW - gap * (cols + 1)) / cols);
  const maxTileH = Math.floor((sheetH - gap * (rows + 1)) / rows);
  const ratio = 413 / 531;

  let drawW = maxTileW;
  let drawH = Math.round(drawW / ratio);
  if (drawH > maxTileH) {
    drawH = maxTileH;
    drawW = Math.round(drawH * ratio);
  }

  const totalGridW = cols * drawW + (cols - 1) * gap;
  const totalGridH = rows * drawH + (rows - 1) * gap;
  const startX = Math.round((sheetW - totalGridW) / 2);
  const startY = Math.round((sheetH - totalGridH) / 2);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = startX + c * (drawW + gap);
      const y = startY + r * (drawH + gap);
      ctx.drawImage(tileImg, x, y, drawW, drawH);

      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, drawW, drawH);
    }
  }

  const blob = await canvasToBlob(canvas, 'image/jpeg', 0.94);
  const dataUrl = await blobToDataUrl(blob);
  return {
    blob,
    dataUrl,
    width: sheetW,
    height: sheetH,
    sizeBytes: blob.size,
    format: 'image/jpeg',
    qualityUsed: 0.94,
  };
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function generatePdfFromImages(options: {
  items: PdfGenerationInput[];
  pageSize: PdfPageSize;
  orientation: PdfOrientation;
  marginMm: number;
  qualityPreset: PdfQualityPreset;
}): Promise<PdfGenerationResult> {
  const { items, pageSize, orientation, marginMm, qualityPreset } = options;
  if (items.length === 0) {
    throw new Error('Add at least one image to generate a PDF.');
  }

  const jpegQuality = qualityPreset === 'high' ? 0.9 : qualityPreset === 'balanced' ? 0.78 : 0.56;
  const maxPixelDim = qualityPreset === 'high' ? 2200 : qualityPreset === 'balanced' ? 1650 : 1240;
  const marginPt = (marginMm / 25.4) * 72;

  interface PreparedPage {
    pageW: number;
    pageH: number;
    drawX: number;
    drawY: number;
    drawW: number;
    drawH: number;
    pxW: number;
    pxH: number;
    jpegBytes: Uint8Array;
  }

  const preparedPages: PreparedPage[] = [];

  for (const item of items) {
    const img = await loadImageFromFile(item.file);
    let pxW = img.naturalWidth || img.width;
    let pxH = img.naturalHeight || img.height;

    const scaleDown = Math.min(1, maxPixelDim / Math.max(pxW, pxH));
    pxW = Math.max(1, Math.round(pxW * scaleDown));
    pxH = Math.max(1, Math.round(pxH * scaleDown));

    const canvas = document.createElement('canvas');
    canvas.width = pxW;
    canvas.height = pxH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context is unavailable.');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, pxW, pxH);
    ctx.drawImage(img, 0, 0, pxW, pxH);

    const dataUrl = canvas.toDataURL('image/jpeg', jpegQuality);
    const base64 = dataUrl.split(',')[1];
    const jpegBytes = base64ToUint8Array(base64);

    let pageW: number;
    let pageH: number;

    if (pageSize === 'fit') {
      const fitW = pxW * 0.75;
      const fitH = pxH * 0.75;
      pageW = fitW + marginPt * 2;
      pageH = fitH + marginPt * 2;
    } else {
      const baseW = pageSize === 'a4' ? 595.28 : 612;
      const baseH = pageSize === 'a4' ? 841.89 : 792;
      const isLandscape =
        orientation === 'landscape' || (orientation === 'auto' && pxW > pxH);
      pageW = isLandscape ? baseH : baseW;
      pageH = isLandscape ? baseW : baseH;
    }

    const availW = Math.max(20, pageW - marginPt * 2);
    const availH = Math.max(20, pageH - marginPt * 2);
    const imgRatio = pxW / pxH;
    const boxRatio = availW / availH;

    let drawW = availW;
    let drawH = availH;
    if (imgRatio > boxRatio) {
      drawH = availW / imgRatio;
    } else {
      drawW = availH * imgRatio;
    }

    const drawX = (pageW - drawW) / 2;
    const drawY = (pageH - drawH) / 2;

    preparedPages.push({
      pageW,
      pageH,
      drawX,
      drawY,
      drawW,
      drawH,
      pxW,
      pxH,
      jpegBytes,
    });
  }

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let currentOffset = 0;

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    currentOffset += bytes.length;
  };
  const pushStr = (str: string) => pushBytes(encoder.encode(str));

  pushStr('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  const totalObjects = 2 + preparedPages.length * 3;
  const offsets = new Array<number>(totalObjects + 1).fill(0);
  const pageRefs = preparedPages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');

  offsets[1] = currentOffset;
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets[2] = currentOffset;
  pushStr(`2 0 obj\n<< /Type /Pages /Kids [ ${pageRefs} ] /Count ${preparedPages.length} >>\nendobj\n`);

  preparedPages.forEach((p, i) => {
    const pageObj = 3 + i * 3;
    const contentObj = 4 + i * 3;
    const imgObj = 5 + i * 3;

    const contentStream = `q\n${p.drawW.toFixed(2)} 0 0 ${p.drawH.toFixed(2)} ${p.drawX.toFixed(2)} ${p.drawY.toFixed(2)} cm\n/Im0 Do\nQ\n`;
    const contentBytes = encoder.encode(contentStream);

    offsets[pageObj] = currentOffset;
    pushStr(
      `${pageObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [ 0 0 ${p.pageW.toFixed(2)} ${p.pageH.toFixed(2)} ] /Resources << /XObject << /Im0 ${imgObj} 0 R >> >> /Contents ${contentObj} 0 R >>\nendobj\n`,
    );

    offsets[contentObj] = currentOffset;
    pushStr(`${contentObj} 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr('\nendstream\nendobj\n');

    offsets[imgObj] = currentOffset;
    pushStr(
      `${imgObj} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.pxW} /Height ${p.pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpegBytes.length} >>\nstream\n`,
    );
    pushBytes(p.jpegBytes);
    pushStr('\nendstream\nendobj\n');
  });

  const xrefOffset = currentOffset;
  pushStr(`xref\n0 ${totalObjects + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i <= totalObjects; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`,
  );

  const blobParts: BlobPart[] = chunks.map((c) => c.slice().buffer as ArrayBuffer);
  const blob = new Blob(blobParts, { type: 'application/pdf' });
  return {
    blob,
    sizeBytes: blob.size,
    pageCount: preparedPages.length,
  };
}
