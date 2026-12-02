import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export interface ResumeEducation {
  id: string;
  degree: string;
  institution: string;
  year: string;
  score: string;
}

export interface ResumeProject {
  id: string;
  title: string;
  details: string;
}

export interface ResumeData {
  template: 'classic-navy' | 'modern-minimal' | 'fresher-compact';
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  city: string;
  link: string;
  objective: string;
  education: ResumeEducation[];
  skills: string;
  projects: ResumeProject[];
  achievements: string;
}

function wrapTextLines(
  text: string,
  maxWidth: number,
  font: { widthOfTextAtSize: (t: string, s: number) => number },
  fontSize: number,
): string[] {
  const paragraphs = text.split('\n');
  const allLines: string[] = [];
  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      allLines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const next = `${current} ${words[i]}`;
      if (font.widthOfTextAtSize(next, fontSize) <= maxWidth) {
        current = next;
      } else {
        allLines.push(current);
        current = words[i];
      }
    }
    allLines.push(current);
  }
  return allLines;
}

function sanitizeAscii(str: string): string {
  return str
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '*')
    .replace(/[^\x20-\x7E\n]/g, ' ');
}

export async function generateResumePdf(data: ResumeData): Promise<Blob> {
  const doc = await PDFDocument.create();
  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 595.28; // A4
  const pageHeight = 841.89;
  const margin = 46;
  const contentWidth = pageWidth - margin * 2;

  let page = doc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  const accentColor =
    data.template === 'classic-navy'
      ? rgb(0.09, 0.22, 0.54)
      : data.template === 'modern-minimal'
        ? rgb(0.11, 0.31, 0.85)
        : rgb(0.06, 0.09, 0.16);
  const darkText = rgb(0.06, 0.09, 0.16);
  const mutedText = rgb(0.35, 0.4, 0.48);
  const lineGray = rgb(0.84, 0.87, 0.91);

  const ensureSpace = (needed: number) => {
    if (y - needed < margin) {
      page = doc.addPage([pageWidth, pageHeight]);
      y = pageHeight - margin;
    }
  };

  // Header
  const safeName = sanitizeAscii(data.fullName || 'Candidate Name');
  page.drawText(safeName, {
    x: margin,
    y: y - 20,
    size: 20,
    font: fontBold,
    color: accentColor,
  });
  y -= 26;

  if (data.headline.trim()) {
    page.drawText(sanitizeAscii(data.headline), {
      x: margin,
      y: y - 10,
      size: 11,
      font: fontBold,
      color: darkText,
    });
    y -= 16;
  }

  const contactParts = [data.email, data.phone, data.city, data.link]
    .map((s) => sanitizeAscii(s.trim()))
    .filter(Boolean);
  if (contactParts.length > 0) {
    const contactLines = wrapTextLines(contactParts.join('  |  '), contentWidth, fontRegular, 9.5);
    for (const line of contactLines) {
      page.drawText(line, {
        x: margin,
        y: y - 10,
        size: 9.5,
        font: fontRegular,
        color: mutedText,
      });
      y -= 13;
    }
  }

  y -= 6;
  page.drawLine({
    start: { x: margin, y },
    end: { x: pageWidth - margin, y },
    thickness: 1.2,
    color: accentColor,
  });
  y -= 16;

  const drawSectionHeading = (title: string) => {
    ensureSpace(34);
    page.drawText(title.toUpperCase(), {
      x: margin,
      y: y - 10,
      size: 10.5,
      font: fontBold,
      color: accentColor,
    });
    y -= 14;
    page.drawLine({
      start: { x: margin, y },
      end: { x: pageWidth - margin, y },
      thickness: 0.6,
      color: lineGray,
    });
    y -= 12;
  };

  const drawParagraph = (text: string, size = 10, bold = false) => {
    const font = bold ? fontBold : fontRegular;
    const lines = wrapTextLines(sanitizeAscii(text), contentWidth, font, size);
    for (const line of lines) {
      ensureSpace(15);
      page.drawText(line, {
        x: margin,
        y: y - size,
        size,
        font,
        color: darkText,
      });
      y -= size + 4;
    }
  };

  if (data.objective.trim()) {
    drawSectionHeading('Career Objective');
    drawParagraph(data.objective);
    y -= 8;
  }

  if (data.education.length > 0) {
    drawSectionHeading('Education');
    for (const edu of data.education) {
      ensureSpace(32);
      const titleLine = `${edu.degree} - ${edu.institution}`;
      page.drawText(sanitizeAscii(titleLine), {
        x: margin,
        y: y - 10,
        size: 10,
        font: fontBold,
        color: darkText,
      });
      const meta = [edu.year, edu.score].filter(Boolean).join('  |  ');
      if (meta) {
        page.drawText(sanitizeAscii(meta), {
          x: margin,
          y: y - 23,
          size: 9.5,
          font: fontRegular,
          color: mutedText,
        });
        y -= 30;
      } else {
        y -= 18;
      }
    }
    y -= 6;
  }

  if (data.skills.trim()) {
    drawSectionHeading('Key Skills');
    drawParagraph(data.skills);
    y -= 8;
  }

  if (data.projects.length > 0) {
    drawSectionHeading('Projects & Internships');
    for (const proj of data.projects) {
      if (!proj.title.trim() && !proj.details.trim()) continue;
      ensureSpace(28);
      if (proj.title.trim()) {
        drawParagraph(proj.title, 10, true);
      }
      if (proj.details.trim()) {
        drawParagraph(proj.details, 9.5, false);
      }
      y -= 4;
    }
    y -= 4;
  }

  if (data.achievements.trim()) {
    drawSectionHeading('Certifications & Achievements');
    drawParagraph(data.achievements);
  }

  const bytes = await doc.save();
  return new Blob([bytes.slice().buffer as ArrayBuffer], { type: 'application/pdf' });
}

export async function generateSimpleTextPdf(title: string, body: string): Promise<Blob> {
  const doc = await PDFDocument.create();
  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 52;
  const contentWidth = pageWidth - margin * 2;

  let page = doc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  page.drawText(sanitizeAscii(title), {
    x: margin,
    y: y - 14,
    size: 14,
    font: fontBold,
    color: rgb(0.09, 0.22, 0.54),
  });
  y -= 28;

  const lines = wrapTextLines(sanitizeAscii(body), contentWidth, fontRegular, 10.5);
  for (const line of lines) {
    if (y - 16 < margin) {
      page = doc.addPage([pageWidth, pageHeight]);
      y = pageHeight - margin;
    }
    if (line) {
      page.drawText(line, {
        x: margin,
        y: y - 10,
        size: 10.5,
        font: fontRegular,
        color: rgb(0.08, 0.1, 0.16),
      });
    }
    y -= 15;
  }

  const bytes = await doc.save();
  return new Blob([bytes.slice().buffer as ArrayBuffer], { type: 'application/pdf' });
}
