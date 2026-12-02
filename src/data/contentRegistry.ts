import { PageSeoMeta, PageSlug } from '../types/routes';

export const LAST_VERIFIED_DATE = '2026-12-02';

export interface ToolDirectoryEntry {
  id: string;
  name: string;
  page: PageSlug;
  subTool: string;
  category: 'Photo Tools' | 'PDF Tools' | 'Calculators' | 'Student Tools';
  description: string;
  keywords: string[];
  popular: boolean;
}

export type JobSector =
  | 'Central Government'
  | 'State Government'
  | 'Railway'
  | 'Banking'
  | 'Police'
  | 'Teaching';

export interface GovernmentJobRecord {
  id: string;
  sector: JobSector;
  organization: string;
  post: string;
  vacancies: string;
  eligibility: string;
  applicationFee: string;
  importantDates: string;
  lastVerified: string;
  domain: string;
  officialUrl: string;
  notificationUrl: string;
}

export interface AdmitCardRecord {
  id: string;
  examName: string;
  authority: string;
  category: string;
  instructions: string[];
  lastVerified: string;
  domain: string;
  officialUrl: string;
}

export type ResultCategory =
  | 'Board Results'
  | 'University Results'
  | 'Government Exam Results';

export interface ExamResultRecord {
  id: string;
  title: string;
  category: ResultCategory;
  authority: string;
  details: string;
  lastVerified: string;
  domain: string;
  officialUrl: string;
}

export interface ExamFormRecord {
  id: string;
  examName: string;
  authority: string;
  eligibility: string;
  requiredDocuments: string[];
  applicationFee: string;
  processSteps: string[];
  lastVerified: string;
  domain: string;
  officialUrl: string;
}

export type ScholarshipType =
  | 'Government Scholarships'
  | 'State Scholarships'
  | 'Private Scholarships';

export interface ScholarshipRecord {
  id: string;
  title: string;
  type: ScholarshipType;
  provider: string;
  eligibility: string;
  requiredDocuments: string[];
  processSteps: string[];
  lastVerified: string;
  domain: string;
  officialUrl: string;
}

export interface PopularExamCard {
  id: string;
  name: string;
  conductor: string;
  photoSpec: string;
  signatureSpec: string;
  officialUrl: string;
  domain: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const PAGE_SEO_META: Record<PageSlug, PageSeoMeta> = {
  home: {
    title: 'ExamFormTools – Everything for Your Exams',
    description:
      'Free browser-based Photo Tools, PDF Tools, Calculators, Resume Builder, Typing Test, Scholarships, and Official Indian Exam Portals.',
    canonicalPath: '/',
  },
  'photo-tools': {
    title: 'Photo Tools – Resizer, Signature, Compressor & Cropper | ExamFormTools',
    description:
      'Resize passport photos and signatures to exact KB limits, crop images, convert JPG/PNG, and make printable passport sheets locally.',
    canonicalPath: '/#/photo-tools',
  },
  'pdf-tools': {
    title: 'PDF Tools – Compress, Merge, Split, Preview & PDF to Image | ExamFormTools',
    description:
      'Compress, merge, split, preview pages, and convert PDFs to images or images to PDF 100% locally in your browser.',
    canonicalPath: '/#/pdf-tools',
  },
  calculators: {
    title: 'Exam & Finance Calculators – Age, Percentage, CGPA, EMI | ExamFormTools',
    description:
      'Calculate cutoff age with category relaxation, board marks percentage, CGPA/GPA, dates, averages, interest, and education loan EMI.',
    canonicalPath: '/#/calculators',
  },
  'student-tools': {
    title: 'Student Tools – Resume Builder, Cover Letter, Typing Test | ExamFormTools',
    description:
      'Build ATS-ready fresher resumes, generate cover letters, practice exam typing speed, count words, and plan study timetables.',
    canonicalPath: '/#/student-tools',
  },
  'government-jobs': {
    title: 'Government Jobs Portal Directory – Central, State, Railway, Bank | ExamFormTools',
    description:
      'Admin-managed directory of verified official Indian recruitment portals for Central, State, Railway, Banking, Police, and Teaching posts.',
    canonicalPath: '/#/government-jobs',
  },
  'admit-cards': {
    title: 'Admit Cards – Official Download Links & Exam Instructions | ExamFormTools',
    description:
      'Access official exam-wise e-Admit Card portals for UPSC, SSC, NTA, IBPS, RRB, and Defence with exam-day document checklists.',
    canonicalPath: '/#/admit-cards',
  },
  'exam-results': {
    title: 'Exam Results – Board, University & Govt Scorecards | ExamFormTools',
    description:
      'Official result portals for CBSE, State Boards, NTA Entrance Scorecards, University NAD/DigiLocker, and UPSC/SSC merit lists.',
    canonicalPath: '/#/exam-results',
  },
  'exam-forms': {
    title: 'Exam Forms – Guides, Eligibility, Documents & Official Links | ExamFormTools',
    description:
      'Step-by-step application guides, required document checklists, fee references, and official OTR links for major Indian exams.',
    canonicalPath: '/#/exam-forms',
  },
  scholarships: {
    title: 'Scholarships – Government, State & Private Portals | ExamFormTools',
    description:
      'Explore verified official portals for National Scholarship Portal, State scholarships, AICTE/UGC schemes, and established private trusts.',
    canonicalPath: '/#/scholarships',
  },
  about: {
    title: 'About Us | ExamFormTools',
    description: 'Learn how ExamFormTools helps Indian students and job applicants prepare exam documents privately in their browser.',
    canonicalPath: '/#/about',
  },
  contact: {
    title: 'Contact Us | ExamFormTools',
    description: 'Contact ExamFormTools to suggest exam presets, report broken official links, or share feedback.',
    canonicalPath: '/#/contact',
  },
  'privacy-policy': {
    title: 'Privacy Policy | ExamFormTools',
    description: 'ExamFormTools processes all photos, signatures, PDFs, and resumes locally in your browser with zero file uploads.',
    canonicalPath: '/#/privacy-policy',
  },
  terms: {
    title: 'Terms and Conditions | ExamFormTools',
    description: 'Terms of use for ExamFormTools free student utilities and official portal directory.',
    canonicalPath: '/#/terms',
  },
  disclaimer: {
    title: 'Disclaimer | ExamFormTools',
    description: 'Non-affiliation disclaimer and official source verification policy for ExamFormTools.',
    canonicalPath: '/#/disclaimer',
  },
  copyright: {
    title: 'Copyright Policy | ExamFormTools',
    description: 'Intellectual property, trademark respect, and open client-side utility licensing information for ExamFormTools.',
    canonicalPath: '/#/copyright',
  },
  sitemap: {
    title: 'HTML Sitemap | ExamFormTools',
    description: 'Complete navigation directory of every tool, exam portal category, and information page on ExamFormTools.',
    canonicalPath: '/#/sitemap',
  },
  faq: {
    title: 'Frequently Asked Questions | ExamFormTools',
    description: 'Answers about local browser privacy, KB sizing, PDF merging, calculators, and official recruitment verification.',
    canonicalPath: '/#/faq',
  },
};

export const ALL_TOOLS_DIRECTORY: ToolDirectoryEntry[] = [
  // Photo Tools (8)
  {
    id: 'photo-resizer',
    name: 'Photo Resizer',
    page: 'photo-tools',
    subTool: 'photo-resizer',
    category: 'Photo Tools',
    description: 'Resize passport photos to exact px dimensions and KB limits for UPSC, SSC, IBPS, NTA, and RRB.',
    keywords: ['photo', 'passport', 'resize', 'kb', 'upsc', 'ssc', 'ibps', 'nta', 'name date'],
    popular: true,
  },
  {
    id: 'signature-resizer',
    name: 'Signature Resizer',
    page: 'photo-tools',
    subTool: 'signature-resizer',
    category: 'Photo Tools',
    description: 'Auto-crop edges, whiten shadowy paper background, sharpen ink, and compress to 10–20 KB.',
    keywords: ['signature', 'sign', '10kb', '20kb', 'white background', 'crop'],
    popular: true,
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    page: 'photo-tools',
    subTool: 'image-compressor',
    category: 'Photo Tools',
    description: 'Reduce JPG, PNG, or WebP file sizes to target KB limits with instant before/after preview.',
    keywords: ['compress', 'reduce kb', 'image size', 'mb to kb'],
    popular: true,
  },
  {
    id: 'image-cropper',
    name: 'Image Cropper',
    page: 'photo-tools',
    subTool: 'image-cropper',
    category: 'Photo Tools',
    description: 'Crop photos and documents to passport, square, 16:9, or custom aspect ratios with rotate & flip.',
    keywords: ['crop', 'rotate', 'flip', 'aspect ratio', 'passport crop'],
    popular: false,
  },
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG',
    page: 'photo-tools',
    subTool: 'jpg-to-png',
    category: 'Photo Tools',
    description: 'Convert JPEG photographs or scans into lossless PNG images directly in your browser.',
    keywords: ['jpg to png', 'jpeg to png', 'convert image'],
    popular: false,
  },
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG',
    page: 'photo-tools',
    subTool: 'png-to-jpg',
    category: 'Photo Tools',
    description: 'Convert PNG images with transparent backgrounds onto clean white or custom backgrounds as JPG.',
    keywords: ['png to jpg', 'png to jpeg', 'white background'],
    popular: false,
  },
  {
    id: 'image-to-pdf-photo',
    name: 'Image to PDF',
    page: 'photo-tools',
    subTool: 'image-to-pdf',
    category: 'Photo Tools',
    description: 'Combine marksheets, caste certificates, and ID proofs into an A4 or Fit-to-Image PDF.',
    keywords: ['image to pdf', 'jpg to pdf', 'marksheet pdf', 'certificate pdf'],
    popular: true,
  },
  {
    id: 'passport-photo-maker',
    name: 'Passport Photo Maker',
    page: 'photo-tools',
    subTool: 'passport-photo-maker',
    category: 'Photo Tools',
    description: 'Create single passport photos or printable A4 / 4×6 multi-photo sheets with cut guides.',
    keywords: ['passport photo sheet', 'a4 passport', '3.5x4.5 cm', 'printable photo'],
    popular: true,
  },

  // PDF Tools (6 distinct + Image to PDF)
  {
    id: 'pdf-compressor',
    name: 'PDF Compressor',
    page: 'pdf-tools',
    subTool: 'pdf-compressor',
    category: 'PDF Tools',
    description: 'Optimize PDF structure or re-compress scanned certificate PDFs to smaller file sizes locally.',
    keywords: ['pdf compress', 'reduce pdf size', 'pdf kb', 'scanned pdf'],
    popular: true,
  },
  {
    id: 'pdf-merger',
    name: 'PDF Merger',
    page: 'pdf-tools',
    subTool: 'pdf-merger',
    category: 'PDF Tools',
    description: 'Reorder and combine multiple PDF marksheets or documents into one clean PDF file.',
    keywords: ['merge pdf', 'combine pdf', 'join pdf'],
    popular: true,
  },
  {
    id: 'pdf-splitter',
    name: 'PDF Splitter',
    page: 'pdf-tools',
    subTool: 'pdf-splitter',
    category: 'PDF Tools',
    description: 'Extract custom page ranges (e.g., 1-3, 5) or split every page into individual PDFs.',
    keywords: ['split pdf', 'extract pages', 'pdf range'],
    popular: false,
  },
  {
    id: 'pdf-page-preview',
    name: 'PDF Page Preview',
    page: 'pdf-tools',
    subTool: 'pdf-page-preview',
    category: 'PDF Tools',
    description: 'Inspect multi-page PDF documents page by page with zoom and page dimension details.',
    keywords: ['pdf viewer', 'pdf preview', 'inspect pdf'],
    popular: false,
  },
  {
    id: 'pdf-to-image',
    name: 'PDF to Image',
    page: 'pdf-tools',
    subTool: 'pdf-to-image',
    category: 'PDF Tools',
    description: 'Render PDF pages at up to 2× resolution and download each page as PNG or JPG.',
    keywords: ['pdf to jpg', 'pdf to png', 'pdf to image'],
    popular: false,
  },

  // Calculators (10)
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    page: 'calculators',
    subTool: 'age-calculator',
    category: 'Calculators',
    description: 'Compute exact age on exam cutoff dates with Central Govt category relaxation checks.',
    keywords: ['age', 'dob', 'cutoff date', 'obc', 'sc', 'st', 'eligibility'],
    popular: true,
  },
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    page: 'calculators',
    subTool: 'percentage-calculator',
    category: 'Calculators',
    description: 'Calculate marks percentage, reverse marks from percentage, and percentage change.',
    keywords: ['percentage', 'marks percentage', 'reverse percentage'],
    popular: true,
  },
  {
    id: 'marks-calculator',
    name: 'Marks Calculator',
    page: 'calculators',
    subTool: 'marks-calculator',
    category: 'Calculators',
    description: 'Build subject-wise board or semester marksheets with grand total and division.',
    keywords: ['marks', 'subject total', 'board marksheet', 'division'],
    popular: false,
  },
  {
    id: 'cgpa-calculator',
    name: 'CGPA Calculator',
    page: 'calculators',
    subTool: 'cgpa-calculator',
    category: 'Calculators',
    description: 'Compute CGPA from course credits and convert CGPA to percentage (CBSE / AICTE / 10-point).',
    keywords: ['cgpa', 'cbse 9.5', 'vtu', 'aicte', 'cgpa to percentage'],
    popular: true,
  },
  {
    id: 'gpa-calculator',
    name: 'GPA Calculator',
    page: 'calculators',
    subTool: 'gpa-calculator',
    category: 'Calculators',
    description: 'Calculate semester GPA using credit hours and letter grades on 10.0 or 4.0 scales.',
    keywords: ['gpa', 'sgpa', 'semester gpa', 'credits'],
    popular: false,
  },
  {
    id: 'average-calculator',
    name: 'Average Calculator',
    page: 'calculators',
    subTool: 'average-calculator',
    category: 'Calculators',
    description: 'Find mean, median, mode, minimum, maximum, and sum from mock test scores.',
    keywords: ['average', 'mean', 'median', 'mock test average'],
    popular: false,
  },
  {
    id: 'date-calculator',
    name: 'Date Calculator',
    page: 'calculators',
    subTool: 'date-calculator',
    category: 'Calculators',
    description: 'Find exact days/working days between dates or add/subtract days to plan deadlines.',
    keywords: ['date difference', 'days left', 'exam countdown', 'working days'],
    popular: false,
  },
  {
    id: 'simple-interest',
    name: 'Simple Interest Calculator',
    page: 'calculators',
    subTool: 'simple-interest',
    category: 'Calculators',
    description: 'Compute Simple Interest and total maturity amount in INR for study or exam practice.',
    keywords: ['simple interest', 'si', 'principal', 'rate'],
    popular: false,
  },
  {
    id: 'compound-interest',
    name: 'Compound Interest Calculator',
    page: 'calculators',
    subTool: 'compound-interest',
    category: 'Calculators',
    description: 'Calculate Compound Interest with yearly, half-yearly, quarterly, or monthly compounding.',
    keywords: ['compound interest', 'ci', 'compounding'],
    popular: false,
  },
  {
    id: 'emi-calculator',
    name: 'EMI Calculator',
    page: 'calculators',
    subTool: 'emi-calculator',
    category: 'Calculators',
    description: 'Estimate monthly education loan EMI, total interest payable, and principal breakdown.',
    keywords: ['emi', 'education loan', 'loan calculator', 'monthly installment'],
    popular: false,
  },

  // Student Tools (8)
  {
    id: 'resume-builder',
    name: 'Resume Builder',
    page: 'student-tools',
    subTool: 'resume-builder',
    category: 'Student Tools',
    description: 'Create clean, ATS-friendly fresher or graduate resumes and download directly as PDF.',
    keywords: ['resume', 'cv', 'fresher resume', 'pdf resume'],
    popular: true,
  },
  {
    id: 'resume-templates',
    name: 'Resume Templates',
    page: 'student-tools',
    subTool: 'resume-templates',
    category: 'Student Tools',
    description: 'Preview and switch between Classic Navy, Two-Column Modern, and Compact Fresher templates.',
    keywords: ['resume template', 'cv template', 'ats template'],
    popular: false,
  },
  {
    id: 'cover-letter',
    name: 'Cover Letter Generator',
    page: 'student-tools',
    subTool: 'cover-letter',
    category: 'Student Tools',
    description: 'Generate and customize structured cover letters and SOP drafts using offline templates.',
    keywords: ['cover letter', 'application letter', 'internship letter'],
    popular: false,
  },
  {
    id: 'word-counter',
    name: 'Word Counter',
    page: 'student-tools',
    subTool: 'word-counter',
    category: 'Student Tools',
    description: 'Track essay and UPSC Mains word limits (150/250/500 words) with text cleanup tools.',
    keywords: ['word counter', 'upsc mains', 'essay limit', 'word count'],
    popular: true,
  },
  {
    id: 'character-counter',
    name: 'Character Counter',
    page: 'student-tools',
    subTool: 'character-counter',
    category: 'Student Tools',
    description: 'Check exact character counts (with/without spaces) and UTF-8 bytes for OTR form fields.',
    keywords: ['character counter', 'char limit', 'otr description'],
    popular: false,
  },
  {
    id: 'typing-speed-test',
    name: 'Typing Speed Test',
    page: 'student-tools',
    subTool: 'typing-speed-test',
    category: 'Student Tools',
    description: 'Practice SSC CHSL/CGL and RRB typing tests with live WPM, accuracy %, and error tracking.',
    keywords: ['typing test', 'wpm', 'ssc typing', 'chsl typing'],
    popular: true,
  },
  {
    id: 'study-timetable',
    name: 'Study Timetable Maker',
    page: 'student-tools',
    subTool: 'study-timetable',
    category: 'Student Tools',
    description: 'Schedule daily and weekly exam subjects with browser-saved slots and CSV export.',
    keywords: ['timetable', 'study schedule', 'routine'],
    popular: false,
  },
  {
    id: 'exam-planner',
    name: 'Exam Preparation Planner',
    page: 'student-tools',
    subTool: 'exam-planner',
    category: 'Student Tools',
    description: 'Track syllabus chapters, revision status, and exam date countdowns locally in your browser.',
    keywords: ['exam planner', 'syllabus tracker', 'revision checklist'],
    popular: false,
  },
];

export const GOVERNMENT_JOBS_DATA: GovernmentJobRecord[] = [
  {
    id: 'job-upsc',
    sector: 'Central Government',
    organization: 'Union Public Service Commission (UPSC)',
    post: 'Civil Services, CDS, NDA, CAPF & Engineering Services',
    vacancies: 'Verify exact vacancy count in active UPSC Notification PDF',
    eligibility: 'Bachelor’s Degree (Class 12 for NDA) from a recognized board/university',
    applicationFee: 'As per UPSC Notice (Exempted for Female / SC / ST / PwBD candidates)',
    importantDates: 'Published per annual UPSC Examination Calendar on official portal',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'upsc.gov.in',
    officialUrl: 'https://upsc.gov.in/whats-new',
    notificationUrl: 'https://upsconline.nic.in',
  },
  {
    id: 'job-ssc',
    sector: 'Central Government',
    organization: 'Staff Selection Commission (SSC)',
    post: 'CGL, CHSL, MTS, Stenographer & Junior Engineer',
    vacancies: 'Verify tentative/final vacancies in official SSC Notice',
    eligibility: '10th / 12th / Graduate / Diploma depending on post level',
    applicationFee: 'Standard SSC rules apply (Women / SC / ST / ESM / PwBD exempted)',
    importantDates: 'Published in official SSC Examination Calendar',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'ssc.gov.in',
    officialUrl: 'https://ssc.gov.in',
    notificationUrl: 'https://ssc.gov.in/portal/notices',
  },
  {
    id: 'job-state-psc',
    sector: 'State Government',
    organization: 'National Career Service & State PSC Directory (India.gov.in)',
    post: 'State Civil Services, PCS, Secretariat & State Group B/C Posts',
    vacancies: 'Check respective State Public Service Commission notification',
    eligibility: 'Graduate / Domicile & State language criteria as notified by State PSC',
    applicationFee: 'Varies by State Government recruitment notification',
    importantDates: 'Check State PSC calendar and official Gazette updates',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'services.india.gov.in',
    officialUrl: 'https://services.india.gov.in/service/listing?cat_id=2&ln=en',
    notificationUrl: 'https://www.ncs.gov.in',
  },
  {
    id: 'job-rrb',
    sector: 'Railway',
    organization: 'Railway Recruitment Boards (Ministry of Railways)',
    post: 'NTPC, ALP, Technician, Junior Engineer & Level-1 Posts',
    vacancies: 'Verify zone-wise CEN vacancy table on official RRB portals',
    eligibility: 'Class 10 + ITI / Diploma / Degree depending on CEN post',
    applicationFee: 'As notified in Centralized Employment Notice (CEN)',
    importantDates: 'Check active Centralized Employment Notice (CEN) timeline',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'rrbcdg.gov.in',
    officialUrl: 'https://www.rrbcdg.gov.in',
    notificationUrl: 'https://www.rrbapply.gov.in',
  },
  {
    id: 'job-ibps',
    sector: 'Banking',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    post: 'CRP PO/MT, Clerical Cadre, Specialist Officers & RRB',
    vacancies: 'Verify participating bank-wise vacancies in CRP notification',
    eligibility: 'Graduation in any discipline (Computer literacy / specific degree for SO)',
    applicationFee: 'Published in each annual IBPS CRP notification PDF',
    importantDates: 'Refer to annual IBPS Tentative Calendar on ibps.in',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'ibps.in',
    officialUrl: 'https://www.ibps.in',
    notificationUrl: 'https://www.ibps.in',
  },
  {
    id: 'job-sbi',
    sector: 'Banking',
    organization: 'State Bank of India (SBI Careers)',
    post: 'Probationary Officer (PO), Junior Associate (Clerk) & CBO',
    vacancies: 'Check circle-wise vacancy table on SBI Careers',
    eligibility: 'Graduation from a recognized university + local language proficiency for Clerk',
    applicationFee: 'As specified in the official SBI recruitment advertisement',
    importantDates: 'Published in SBI Current Openings portal',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'sbi.co.in',
    officialUrl: 'https://sbi.co.in/web/careers',
    notificationUrl: 'https://sbi.co.in/web/careers/current-openings',
  },
  {
    id: 'job-police',
    sector: 'Police',
    organization: 'CAPF / Delhi Police (via SSC) & Join Indian Army',
    post: 'Sub-Inspector (CPO), Constable (GD), Delhi Police & Agniveer',
    vacancies: 'Verify force-wise & category-wise vacancies in official notice',
    eligibility: '10th / 12th / Graduate + Physical Efficiency & Medical Standards',
    applicationFee: 'As notified by SSC / MHA / Defence Recruitment Board',
    importantDates: 'Check official notice window before closing date',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'ssc.gov.in',
    officialUrl: 'https://ssc.gov.in',
    notificationUrl: 'https://joinindianarmy.nic.in',
  },
  {
    id: 'job-teaching',
    sector: 'Teaching',
    organization: 'Kendriya Vidyalaya Sangathan (KVS), NVS & CBSE CTET',
    post: 'PGT, TGT, PRT, Principal & Teacher Eligibility Certification',
    vacancies: 'Verify subject-wise recruitment drive on KVS/NVS portals',
    eligibility: 'Degree / D.El.Ed / B.Ed + CTET Qualification as per NCTE norms',
    applicationFee: 'Published in official KVS / NVS / CTET Information Bulletin',
    importantDates: 'Check official KVS, NVS, and CTET portals directly',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'kvsangathan.nic.in',
    officialUrl: 'https://kvsangathan.nic.in',
    notificationUrl: 'https://ctet.nic.in',
  },
];

export const ADMIT_CARDS_DATA: AdmitCardRecord[] = [
  {
    id: 'admit-upsc',
    examName: 'UPSC Civil Services, NDA, CDS & Recruitment Tests',
    authority: 'Union Public Service Commission',
    category: 'Central Civil & Defence',
    instructions: [
      'Download e-Admit Card using Registration ID or Roll Number.',
      'Carry the printed e-Admit Card along with the exact original photo ID mentioned on it.',
      'Bring two recent passport photographs if your printed photo on the admit card is unclear.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'upsconline.nic.in',
    officialUrl: 'https://upsconline.nic.in',
  },
  {
    id: 'admit-ssc',
    examName: 'SSC CGL, CHSL, MTS, GD & Selection Posts',
    authority: 'Staff Selection Commission',
    category: 'Central Recruitment',
    instructions: [
      'Log in through the unified OTR candidate dashboard on ssc.gov.in.',
      'Verify exam city, shift reporting time, and entry closing time.',
      'Carry an original photo ID matching your exact Date of Birth on the Admit Card.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'ssc.gov.in',
    officialUrl: 'https://ssc.gov.in',
  },
  {
    id: 'admit-nta',
    examName: 'JEE Main, NEET UG, CUET UG/PG & UGC NET',
    authority: 'National Testing Agency (NTA)',
    category: 'National Entrance Tests',
    instructions: [
      'Check Advance City Intimation Slip before final Admit Card release.',
      'Paste the same passport photograph used in your application form on the Admit Card if instructed.',
      'Read prohibited items and dress code guidelines in the Information Bulletin.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'exams.nta.ac.in',
    officialUrl: 'https://exams.nta.ac.in',
  },
  {
    id: 'admit-ibps',
    examName: 'IBPS PO, Clerk, RRB & Specialist Officer Call Letters',
    authority: 'Institute of Banking Personnel Selection',
    category: 'Banking Examinations',
    instructions: [
      'Download Prelims/Mains call letter together with the official Information Handout.',
      'Paste a passport photo on the call letter and carry one additional identical photo.',
      'Keep both original photo ID and one photocopy ready at the exam centre.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'ibps.in',
    officialUrl: 'https://www.ibps.in',
  },
  {
    id: 'admit-rrb',
    examName: 'Indian Railways RRB NTPC, ALP, Technician & JE',
    authority: 'Railway Recruitment Boards',
    category: 'Railway Recruitment',
    instructions: [
      'Check City Intimation 10 days prior and download e-Call Letter 4 days before CBT.',
      'Verify biometric / Aadhaar verification instructions on your call letter.',
      'Travel pass details (if applicable for SC/ST candidates) appear inside the official login.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'rrbcdg.gov.in',
    officialUrl: 'https://www.rrbcdg.gov.in',
  },
];

export const EXAM_RESULTS_DATA: ExamResultRecord[] = [
  {
    id: 'res-cbse',
    title: 'CBSE Class 10 & Class 12 Board Results',
    category: 'Board Results',
    authority: 'Central Board of Secondary Education',
    details: 'Official roll-number and school-code based results, compartment results, and marks verification.',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'results.cbse.nic.in',
    officialUrl: 'https://results.cbse.nic.in',
  },
  {
    id: 'res-cisce',
    title: 'ICSE (Class 10) & ISC (Class 12) Board Results',
    category: 'Board Results',
    authority: 'Council for the Indian School Certificate Examinations',
    details: 'Official CISCE result portal using UID and Index Number.',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'results.cisce.org',
    officialUrl: 'https://results.cisce.org',
  },
  {
    id: 'res-digilocker',
    title: 'DigiLocker / NAD University & Board Marksheets',
    category: 'University Results',
    authority: 'National Academic Depository (MeitY)',
    details: 'Access digitally verified university degrees, semester marksheets, and migration certificates.',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'digilocker.gov.in',
    officialUrl: 'https://www.digilocker.gov.in',
  },
  {
    id: 'res-samarth',
    title: 'UGC & Central University Examination Portals (Samarth)',
    category: 'University Results',
    authority: 'Ministry of Education / UGC',
    details: 'Official directory of higher education institutions, degree verification, and university updates.',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'ugc.gov.in',
    officialUrl: 'https://www.ugc.gov.in',
  },
  {
    id: 'res-upsc',
    title: 'UPSC Written Results, Final Merit Lists & Cut-Off Marks',
    category: 'Government Exam Results',
    authority: 'Union Public Service Commission',
    details: 'Official roll-number PDFs, name-wise final lists, and category-wise cut-off marks.',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'upsc.gov.in',
    officialUrl: 'https://upsc.gov.in/exams-related-info/written-result',
  },
  {
    id: 'res-ssc',
    title: 'SSC Tier-Wise Results, Write-Ups & Final Answer Keys',
    category: 'Government Exam Results',
    authority: 'Staff Selection Commission',
    details: 'Official PDF merit lists, normalized scorecards, and post-preference cut-offs.',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'ssc.gov.in',
    officialUrl: 'https://ssc.gov.in',
  },
  {
    id: 'res-nta',
    title: 'NTA Scorecards (JEE Main, NEET UG, CUET, UGC NET)',
    category: 'Government Exam Results',
    authority: 'National Testing Agency',
    details: 'Official percentile scorecards, All India Rank cards, and final answer keys.',
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'exams.nta.ac.in',
    officialUrl: 'https://exams.nta.ac.in',
  },
];

export const EXAM_FORMS_DATA: ExamFormRecord[] = [
  {
    id: 'form-upsc-otr',
    examName: 'UPSC One-Time Registration (OTR) & Exam Forms',
    authority: 'Union Public Service Commission',
    eligibility: 'Varies by examination (Graduate for CSE/CDS, 10+2 for NDA)',
    requiredDocuments: [
      'Recent passport photo (350×450 px or as notified, 20–300 KB)',
      'Clear scanned signature on white paper',
      'Photo ID Card (Aadhaar / Voter ID / PAN / Passport / DL) in PDF',
      'Class 10 certificate for Date of Birth verification',
    ],
    applicationFee: 'Check active UPSC Notification (Female / SC / ST / PwBD exempted)',
    processSteps: [
      'Complete OTR profile once on upsconline.nic.in.',
      'Select active exam notification and fill Part-I details.',
      'Pay fee (if applicable), upload Photo, Signature & Photo ID PDF, and choose exam centre.',
      'Download final submitted application PDF for future reference.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'upsconline.nic.in',
    officialUrl: 'https://upsconline.nic.in',
  },
  {
    id: 'form-ssc-otr',
    examName: 'SSC OTR & Combined Recruitment Forms',
    authority: 'Staff Selection Commission',
    eligibility: '10th (MTS/GD), 12th (CHSL/Steno), Bachelor’s Degree (CGL)',
    requiredDocuments: [
      'Live photo capture or compliant passport photo as per notice',
      'Scanned signature (10–20 KB JPEG)',
      'Class 10 Roll Number & Passing Year details',
      'Valid Category / PwBD / ESM certificate numbers if claiming reservation',
    ],
    applicationFee: 'Check official SSC Notice (Exemptions apply for Women/SC/ST/PwBD/ESM)',
    processSteps: [
      'Register on the new ssc.gov.in portal to generate OTR ID.',
      'Verify mobile and email via OTP.',
      'Open the active exam under Live Examinations and verify pre-filled OTR data.',
      'Upload signature/photo per specification, pay fee, and save application print.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'ssc.gov.in',
    officialUrl: 'https://ssc.gov.in',
  },
  {
    id: 'form-nta',
    examName: 'NTA Entrance Applications (JEE Main, NEET UG, CUET, NET)',
    authority: 'National Testing Agency',
    eligibility: 'Class 12 appearing/passed (UG exams) or Master’s / Graduate (NET / PG)',
    requiredDocuments: [
      'Passport & Postcard photo (10–200 KB JPG)',
      'Signature on white paper (4–30 KB JPG)',
      'Category / PwBD / Class 10 Certificate PDF (50–300 KB)',
      'Thumb impression where specified in bulletin',
    ],
    applicationFee: 'Specified category-wise in each NTA Information Bulletin',
    processSteps: [
      'Read the official Information Bulletin on exams.nta.ac.in.',
      'Register to receive your Application Number and set a password.',
      'Fill academic, exam city, and medium details carefully.',
      'Upload formatted photo, signature & PDFs, pay fee, and download Confirmation Page.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'exams.nta.ac.in',
    officialUrl: 'https://exams.nta.ac.in',
  },
  {
    id: 'form-ibps',
    examName: 'IBPS CRP Online Applications (PO / Clerk / RRB / SO)',
    authority: 'Institute of Banking Personnel Selection',
    eligibility: 'Graduate in any discipline from a recognized university',
    requiredDocuments: [
      'Passport Photo (200×230 px, 20–50 KB JPG)',
      'Signature in black ink (140×60 px, 10–20 KB JPG)',
      'Left Thumb Impression (20–50 KB JPG)',
      'Hand-written Declaration on white paper (50–100 KB JPG)',
    ],
    applicationFee: 'Published category-wise in each IBPS CRP advertisement',
    processSteps: [
      'Open active CRP registration link on ibps.in.',
      'Complete basic registration to obtain Provisional Registration Number & Password.',
      'Upload all four scanned items (Photo, Signature, Thumb, Declaration).',
      'Select bank preferences, verify preview, submit, and print e-Receipt.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'ibps.in',
    officialUrl: 'https://www.ibps.in',
  },
];

export const SCHOLARSHIPS_DATA: ScholarshipRecord[] = [
  {
    id: 'sch-nsp',
    title: 'National Scholarship Portal (NSP) Central & UGC/AICTE Schemes',
    type: 'Government Scholarships',
    provider: 'Government of India (MeitY / Ministries)',
    eligibility: 'Pre-Matric, Post-Matric, Merit-cum-Means, and Central Sector College Students per ministry income & merit rules',
    requiredDocuments: [
      'OTR ID & Aadhaar-seeded bank account',
      'Previous year marksheet & current Bonafide Certificate',
      'Income, Caste / Domicile certificates (if applicable)',
      'Fee receipt from current institution',
    ],
    processSteps: [
      'Generate NSP One-Time Registration (OTR) on scholarships.gov.in.',
      'Log in, select eligible Central / UGC / AICTE scheme, and upload scanned PDFs.',
      'Submit and track Institute Nodal Officer (INO) & District verification.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'scholarships.gov.in',
    officialUrl: 'https://scholarships.gov.in',
  },
  {
    id: 'sch-aicte',
    title: 'AICTE Pragati, Saksham & Swanath Technical Scholarships',
    type: 'Government Scholarships',
    provider: 'All India Council for Technical Education (AICTE)',
    eligibility: 'Girl students (Pragati), differently-abled students (Saksham), and eligible wards (Swanath) in AICTE-approved Degree/Diploma courses',
    requiredDocuments: [
      'Class 10 & 12 marksheets and AICTE institution admission letter',
      'Family income certificate & Category/Disability certificate as applicable',
      'Tuition fee receipt & bank passbook copy',
    ],
    processSteps: [
      'Check scheme guidelines on aicte-india.org.',
      'Apply through National Scholarship Portal (NSP) during the active annual cycle.',
      'Complete institute verification before the official deadline.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'aicte-india.org',
    officialUrl: 'https://www.aicte-india.org/schemes/students-development-schemes',
  },
  {
    id: 'sch-myscheme',
    title: 'myScheme Official State & Central Scholarship Discovery',
    type: 'State Scholarships',
    provider: 'National e-Governance Division (NeGD)',
    eligibility: 'Filter by your State of domicile, education level, category, and family income',
    requiredDocuments: [
      'State Domicile Certificate & Caste/Income Certificate',
      'Academic marksheets & institution enrollment proof',
      'Bank account linked with NPCI / Aadhaar mapper',
    ],
    processSteps: [
      'Visit myscheme.gov.in and run the guided eligibility checker.',
      'Review official state portal link (e.g., UP Scholarship, MahaDBT, SSP Karnataka, Medhavi).',
      'Submit application directly on your State Government scholarship portal.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'myscheme.gov.in',
    officialUrl: 'https://www.myscheme.gov.in',
  },
  {
    id: 'sch-vidyalakshmi',
    title: 'PM-Vidyalaxmi & Vidya Lakshmi Education Portal',
    type: 'Government Scholarships',
    provider: 'Department of Financial Services, Govt of India',
    eligibility: 'Indian students seeking education loans and Central Sector Interest Subsidy (CSIS) for higher studies',
    requiredDocuments: [
      'Admission letter from recognized higher education institution',
      'Academic marksheets & KYC documents',
      'Parent/guardian income proof for interest subsidy',
    ],
    processSteps: [
      'Register on vidyalakshmi.co.in and fill the Common Education Loan Application Form.',
      'Apply to participating banks and track sanction status online.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'vidyalakshmi.co.in',
    officialUrl: 'https://www.vidyalakshmi.co.in',
  },
  {
    id: 'sch-reliance',
    title: 'Reliance Foundation Undergraduate & Postgraduate Scholarships',
    type: 'Private Scholarships',
    provider: 'Reliance Foundation',
    eligibility: 'First-year full-time UG/PG Indian students meeting merit and household income criteria defined per cycle',
    requiredDocuments: [
      'Class 12 / UG marksheet and college enrollment proof',
      'Family income proof & personal statement essays',
      'Passport photo and identity proof',
    ],
    processSteps: [
      'Check open cycle eligibility on scholarships.reliancefoundation.org.',
      'Complete online application form, essay responses, and mandatory aptitude test.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'scholarships.reliancefoundation.org',
    officialUrl: 'https://www.scholarships.reliancefoundation.org',
  },
  {
    id: 'sch-tata',
    title: 'Tata Trusts Medical, Engineering & Higher Education Grants',
    type: 'Private Scholarships',
    provider: 'Tata Trusts',
    eligibility: 'Indian students enrolled in undergraduate/postgraduate healthcare, engineering, or overseas programmes as notified',
    requiredDocuments: [
      'Marksheets, fee structure, and bonafide certificate',
      'Bank details and family income documents',
    ],
    processSteps: [
      'Review open grant windows directly on tatatrusts.org/our-work/individual-grants-programme/education-grants.',
      'Submit online application with verified academic PDFs before window closure.',
    ],
    lastVerified: LAST_VERIFIED_DATE,
    domain: 'tatatrusts.org',
    officialUrl: 'https://www.tatatrusts.org/our-work/individual-grants-programme/education-grants',
  },
];

export const POPULAR_EXAMS_DATA: PopularExamCard[] = [
  {
    id: 'exam-upsc',
    name: 'UPSC CSE / CDS / NDA',
    conductor: 'Union Public Service Commission',
    photoSpec: '350×450 px · 20–300 KB JPG',
    signatureSpec: '350×150 px · 20–300 KB JPG',
    officialUrl: 'https://upsc.gov.in',
    domain: 'upsc.gov.in',
  },
  {
    id: 'exam-ssc',
    name: 'SSC CGL / CHSL / MTS / GD',
    conductor: 'Staff Selection Commission',
    photoSpec: '350×450 px · 20–50 KB JPG',
    signatureSpec: '350×150 px · 10–20 KB JPG',
    officialUrl: 'https://ssc.gov.in',
    domain: 'ssc.gov.in',
  },
  {
    id: 'exam-ibps',
    name: 'IBPS PO / Clerk / RRB',
    conductor: 'Institute of Banking Personnel Selection',
    photoSpec: '200×230 px · 20–50 KB JPG',
    signatureSpec: '140×60 px · 10–20 KB JPG',
    officialUrl: 'https://www.ibps.in',
    domain: 'ibps.in',
  },
  {
    id: 'exam-nta',
    name: 'NEET UG / JEE Main / CUET',
    conductor: 'National Testing Agency',
    photoSpec: '200×260 px · 10–200 KB JPG',
    signatureSpec: '280×100 px · 4–30 KB JPG',
    officialUrl: 'https://exams.nta.ac.in',
    domain: 'exams.nta.ac.in',
  },
  {
    id: 'exam-rrb',
    name: 'RRB NTPC / ALP / Group D',
    conductor: 'Railway Recruitment Boards',
    photoSpec: '320×400 px · 20–50 KB JPG',
    signatureSpec: '280×120 px · 10–40 KB JPG',
    officialUrl: 'https://www.rrbcdg.gov.in',
    domain: 'rrbcdg.gov.in',
  },
  {
    id: 'exam-ctet',
    name: 'CTET / State TET',
    conductor: 'CBSE / State Boards',
    photoSpec: '350×450 px · 10–100 KB JPG',
    signatureSpec: '350×150 px · 3–30 KB JPG',
    officialUrl: 'https://ctet.nic.in',
    domain: 'ctet.nic.in',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-local-privacy',
    question: 'Do my photos, signatures, PDFs, or resumes ever get uploaded to a server?',
    answer:
      'No. All Photo Tools, PDF Tools, Calculators, and Student Tools execute 100% locally in your browser using HTML5 Canvas, pdf-lib, and PDF.js. Your personal files never leave your device.',
  },
  {
    id: 'faq-pdf-tools',
    question: 'Are PDF Merger, Splitter, Compressor, and PDF to Image genuinely functional without paid APIs?',
    answer:
      'Yes. We use open-source client-side PDF engines running inside your browser tab so you can merge PDFs, extract specific pages, inspect page previews, convert PDFs to PNG/JPG, and compress scanned PDFs with zero server uploads or paywalls.',
  },
  {
    id: 'faq-job-verification',
    question: 'Why do Government Job and Scholarship cards link to official portals instead of listing estimated deadlines?',
    answer:
      'ExamFormTools follows a strict zero-fabrication policy. Rather than inventing vacancy counts or guessing closing dates, our admin-managed directory shows the last verified date and links directly to authentic .gov.in, .nic.in, or official foundation websites.',
  },
  {
    id: 'faq-photo-kb',
    question: 'How do I resize a passport photo to stay strictly between 20 KB and 50 KB?',
    answer:
      'Open Photo Resizer, click your exam preset (such as UPSC / SSC or IBPS / SBI), and enable "Auto-compress to stay under Max KB". The tool iteratively adjusts JPEG quality so the exported image meets the size rule cleanly.',
  },
  {
    id: 'faq-resume-data',
    question: 'Is my Resume or Study Timetable saved online?',
    answer:
      'No. Your Resume Builder content stays in memory during your session (with optional browser-only localStorage persistence for your Study Timetable and Exam Planner) and exports cleanly as a downloadable PDF.',
  },
  {
    id: 'faq-login',
    question: 'Do I need to sign up or share Aadhaar / mobile details to use ExamFormTools?',
    answer:
      'Never. Every tool and official portal link is open without compulsory registration. We never ask for Aadhaar numbers, passwords, or sensitive identity documents.',
  },
];
