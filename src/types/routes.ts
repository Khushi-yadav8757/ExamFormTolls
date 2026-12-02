export type PageSlug =
  | 'home'
  | 'photo-tools'
  | 'pdf-tools'
  | 'calculators'
  | 'student-tools'
  | 'government-jobs'
  | 'admit-cards'
  | 'exam-results'
  | 'exam-forms'
  | 'scholarships'
  | 'about'
  | 'contact'
  | 'privacy-policy'
  | 'terms'
  | 'disclaimer'
  | 'copyright'
  | 'sitemap'
  | 'faq';

export type PhotoToolKey =
  | 'photo-resizer'
  | 'signature-resizer'
  | 'image-compressor'
  | 'image-cropper'
  | 'jpg-to-png'
  | 'png-to-jpg'
  | 'image-to-pdf'
  | 'passport-photo-maker';

export type PdfToolKey =
  | 'pdf-compressor'
  | 'pdf-merger'
  | 'pdf-splitter'
  | 'image-to-pdf'
  | 'pdf-page-preview'
  | 'pdf-to-image';

export type CalculatorToolKey =
  | 'age-calculator'
  | 'percentage-calculator'
  | 'marks-calculator'
  | 'cgpa-calculator'
  | 'gpa-calculator'
  | 'average-calculator'
  | 'date-calculator'
  | 'simple-interest'
  | 'compound-interest'
  | 'emi-calculator';

export type StudentToolKey =
  | 'resume-builder'
  | 'resume-templates'
  | 'cover-letter'
  | 'word-counter'
  | 'character-counter'
  | 'typing-speed-test'
  | 'study-timetable'
  | 'exam-planner';

export interface RouteState {
  page: PageSlug;
  subTool?: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
}
