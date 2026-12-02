import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  Lock,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import {
  CalculatorToolKey,
  PageSlug,
  PdfToolKey,
  PhotoToolKey,
  StudentToolKey,
} from './types/routes';
import {
  ADMIT_CARDS_DATA,
  ALL_TOOLS_DIRECTORY,
  EXAM_RESULTS_DATA,
  FAQ_ITEMS,
  GOVERNMENT_JOBS_DATA,
  LAST_VERIFIED_DATE,
  PAGE_SEO_META,
  POPULAR_EXAMS_DATA,
  SCHOLARSHIPS_DATA,
} from './data/contentRegistry';
import { ToolCard } from './components/ui/ToolCard';
import { PhotoToolsSuite } from './components/tools/PhotoToolsSuite';
import { PdfToolsSuite } from './components/tools/PdfToolsSuite';
import { CalculatorsSuite } from './components/tools/CalculatorsSuite';
import { StudentToolsSuite } from './components/tools/StudentToolsSuite';
import {
  AdmitCardsPage,
  ExamFormsPage,
  ExamResultsPage,
  GovernmentJobsPage,
  ScholarshipsPage,
} from './components/PortalDirectoryPages';
import { InfoPageSlug, InfoPages } from './components/InfoPages';

const VALID_PAGES = new Set<PageSlug>([
  'home',
  'photo-tools',
  'pdf-tools',
  'calculators',
  'student-tools',
  'government-jobs',
  'admit-cards',
  'exam-results',
  'exam-forms',
  'scholarships',
  'about',
  'contact',
  'privacy-policy',
  'terms',
  'disclaimer',
  'copyright',
  'sitemap',
  'faq',
]);

function parseHashRoute(): { page: PageSlug; subTool?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home' };
  const [pagePart, subPart] = raw.split('/');
  if (VALID_PAGES.has(pagePart as PageSlug)) {
    return { page: pagePart as PageSlug, subTool: subPart || undefined };
  }
  return { page: 'home' };
}

const BrandLogo: React.FC<{ darkBg?: boolean }> = ({ darkBg = false }) => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="shrink-0"
  >
    <defs>
      <linearGradient id={darkBg ? 'eftLogoDark' : 'eftLogoLight'} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2563EB" />
        <stop offset="1" stopColor="#6366F1" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="9" fill={`url(#${darkBg ? 'eftLogoDark' : 'eftLogoLight'})`} />
    <path
      d="M9.5 8.5H18.5L22.5 12.5V23C22.5 23.5523 22.0523 24 21.5 24H9.5C8.94772 24 8.5 23.5523 8.5 23V9.5C8.5 8.94772 8.94772 8.5 9.5 8.5Z"
      fill="white"
    />
    <path d="M18 8.5V13H22.5" fill="#BFDBFE" />
    <path d="M11.5 16.5H19M11.5 19.75H16.25" stroke="#1D4ED8" strokeWidth="1.85" strokeLinecap="round" />
  </svg>
);

export default function App() {
  const initial = useMemo(() => parseHashRoute(), []);
  const [page, setPage] = useState<PageSlug>(initial.page);
  const [photoTool, setPhotoTool] = useState<PhotoToolKey>(
    (initial.page === 'photo-tools' && initial.subTool ? initial.subTool : 'photo-resizer') as PhotoToolKey,
  );
  const [pdfTool, setPdfTool] = useState<PdfToolKey>(
    (initial.page === 'pdf-tools' && initial.subTool ? initial.subTool : 'pdf-compressor') as PdfToolKey,
  );
  const [calcTool, setCalcTool] = useState<CalculatorToolKey>(
    (initial.page === 'calculators' && initial.subTool ? initial.subTool : 'age-calculator') as CalculatorToolKey,
  );
  const [studentTool, setStudentTool] = useState<StudentToolKey>(
    (initial.page === 'student-tools' && initial.subTool ? initial.subTool : 'resume-builder') as StudentToolKey,
  );

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [portalsMenuOpen, setPortalsMenuOpen] = useState<boolean>(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const portalsDropdownRef = useRef<HTMLDivElement>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterConsent, setNewsletterConsent] = useState<boolean>(false);
  const [newsletterError, setNewsletterError] = useState<string>('');
  const [newsletterSuccess, setNewsletterSuccess] = useState<boolean>(false);

  const navigate = (targetPage: PageSlug, subTool?: string) => {
    setPage(targetPage);
    setMobileMenuOpen(false);
    setPortalsMenuOpen(false);

    if (targetPage === 'photo-tools' && subTool) setPhotoTool(subTool as PhotoToolKey);
    if (targetPage === 'pdf-tools' && subTool) setPdfTool(subTool as PdfToolKey);
    if (targetPage === 'calculators' && subTool) setCalcTool(subTool as CalculatorToolKey);
    if (targetPage === 'student-tools' && subTool) setStudentTool(subTool as StudentToolKey);

    const nextHash =
      targetPage === 'home'
        ? '#/'
        : subTool
          ? `#/${targetPage}/${subTool}`
          : `#/${targetPage}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Close Portals dropdown on Escape or outside click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPortalsMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (
        portalsDropdownRef.current &&
        !portalsDropdownRef.current.contains(e.target as Node)
      ) {
        setPortalsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onMouseDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, []);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setPage(parsed.page);
      if (parsed.page === 'photo-tools' && parsed.subTool) setPhotoTool(parsed.subTool as PhotoToolKey);
      if (parsed.page === 'pdf-tools' && parsed.subTool) setPdfTool(parsed.subTool as PdfToolKey);
      if (parsed.page === 'calculators' && parsed.subTool) setCalcTool(parsed.subTool as CalculatorToolKey);
      if (parsed.page === 'student-tools' && parsed.subTool) setStudentTool(parsed.subTool as StudentToolKey);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update SEO document title, meta description, OpenGraph, and canonical URL dynamically
  useEffect(() => {
    const meta = PAGE_SEO_META[page] || PAGE_SEO_META.home;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${window.location.origin}${meta.canonicalPath}`);
    }
  }, [page]);

  // Global search across tools, jobs, admit cards, results, scholarships
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;

    const tools = ALL_TOOLS_DIRECTORY.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.includes(q)),
    );

    const jobs = GOVERNMENT_JOBS_DATA.filter(
      (j) =>
        j.organization.toLowerCase().includes(q) ||
        j.post.toLowerCase().includes(q) ||
        j.sector.toLowerCase().includes(q),
    );

    const admitCards = ADMIT_CARDS_DATA.filter(
      (a) =>
        a.examName.toLowerCase().includes(q) ||
        a.authority.toLowerCase().includes(q),
    );

    const results = EXAM_RESULTS_DATA.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.authority.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q),
    );

    const scholarships = SCHOLARSHIPS_DATA.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.provider.toLowerCase().includes(q) ||
        s.type.toLowerCase().includes(q),
    );

    return {
      tools,
      jobs,
      admitCards,
      results,
      scholarships,
      total: tools.length + jobs.length + admitCards.length + results.length + scholarships.length,
    };
  }, [searchQuery]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    if (!newsletterConsent) {
      setNewsletterError('Please confirm the privacy notice checkbox before subscribing.');
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
  };

  const popularTools = ALL_TOOLS_DIRECTORY.filter((t) => t.popular);
  const photoAndPdfTools = ALL_TOOLS_DIRECTORY.filter(
    (t) => t.category === 'Photo Tools' || t.category === 'PDF Tools',
  ).slice(0, 6);

  const isPortalPage =
    page === 'government-jobs' ||
    page === 'admit-cards' ||
    page === 'exam-results' ||
    page === 'exam-forms' ||
    page === 'scholarships';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 overflow-x-clip">
      {/* Compact Single-Row Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo + Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
            className="inline-flex items-center gap-2.5 text-lg font-extrabold font-display tracking-tight text-slate-950 whitespace-nowrap shrink-0"
          >
            <BrandLogo />
            <span>
              ExamForm<span className="text-blue-700">Tools</span>
            </span>
          </a>

          {/* Primary Single-Row Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 text-sm font-semibold text-slate-600">
            {(
              [
                ['photo-tools', 'Photo Tools'],
                ['pdf-tools', 'PDF Tools'],
                ['calculators', 'Calculators'],
                ['student-tools', 'Student Tools'],
                ['government-jobs', 'Govt Jobs'],
              ] as const
            ).map(([slug, label]) => {
              const active = page === slug;
              return (
                <a
                  key={slug}
                  href={`#/${slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(slug);
                  }}
                  className={`px-3 py-2 rounded-xl transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-blue-50 text-blue-700 font-bold'
                      : 'hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  {label}
                </a>
              );
            })}

            {/* Official Portals & Guides Dropdown */}
            <div className="relative" ref={portalsDropdownRef}>
              <button
                type="button"
                onClick={() => setPortalsMenuOpen((v) => !v)}
                aria-expanded={portalsMenuOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  page === 'admit-cards' ||
                  page === 'exam-results' ||
                  page === 'scholarships' ||
                  page === 'faq' ||
                  page === 'about'
                    ? 'bg-blue-50 text-blue-700 font-bold'
                    : 'hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                <span>Portals</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    portalsMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {portalsMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 bg-white border border-slate-200/90 rounded-2xl shadow-2xl shadow-slate-900/15 p-2 space-y-1 z-50"
                >
                  {(
                    [
                      ['admit-cards', 'Admit Cards', 'Official e-Admit Card portals'],
                      ['exam-results', 'Exam Results', 'Board, university & govt results'],
                      ['exam-forms', 'Exam Forms', 'Documents, fees & guidelines'],
                      ['scholarships', 'Scholarships', 'Govt, state & foundation aid'],
                      ['about', 'About & Privacy', '100% browser-local guarantee'],
                      ['faq', 'FAQ & Help', 'Common student questions'],
                    ] as const
                  ).map(([slug, label, sub]) => (
                    <button
                      key={slug}
                      type="button"
                      role="menuitem"
                      onClick={() => navigate(slug)}
                      className={`w-full text-left px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                        page === slug
                          ? 'bg-blue-50 text-blue-800'
                          : 'hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <p className="text-xs font-bold">{label}</p>
                      <p className="text-[11px] text-slate-500">{sub}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Primary CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('exam-forms')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-md shadow-blue-700/20 hover:from-blue-800 hover:to-indigo-700 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Exam Forms</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto shadow-xl">
            {(
              [
                ['home', 'Home'],
                ['photo-tools', 'Photo Tools (8 Tools)'],
                ['pdf-tools', 'PDF Tools (6 Tools)'],
                ['calculators', 'Calculators (10 Tools)'],
                ['student-tools', 'Student Tools (8 Tools)'],
                ['government-jobs', 'Government Jobs'],
                ['admit-cards', 'Admit Cards'],
                ['exam-results', 'Exam Results'],
                ['exam-forms', 'Exam Forms'],
                ['scholarships', 'Scholarships'],
                ['about', 'About Us'],
                ['contact', 'Contact Us'],
                ['faq', 'FAQ'],
              ] as const
            ).map(([slug, label]) => (
              <button
                key={slug}
                type="button"
                onClick={() => navigate(slug)}
                className={`block w-full text-left px-3.5 py-2.5 text-sm font-semibold rounded-xl cursor-pointer transition-colors ${
                  page === slug ? 'bg-blue-50 text-blue-800' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Route Views */}
      <main className="flex-1">
        {page === 'home' && (
          <>
            {/* 1. SaaS + EdTech Gradient Hero with Decorative Abstract Visuals & Search */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1120] via-[#172554] to-[#312E81] text-white">
              <div className="absolute inset-0 bg-grid-navy opacity-70 pointer-events-none" />
              <div
                aria-hidden="true"
                className="absolute -top-28 -right-24 w-[460px] h-[460px] rounded-full bg-indigo-500/25 blur-3xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-blue-500/20 blur-3xl pointer-events-none"
              />

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Left: Headline, CTAs & Trust Indicators */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-semibold text-blue-100">
                      <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                      <span>Everything for Your Exams · 100% Browser-Local</span>
                    </div>

                    <h1
                      className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold font-display tracking-tight leading-[1.09] text-white"
                      style={{ textWrap: 'balance' }}
                    >
                      Everything You Need for Your Exams, All in One Place.
                    </h1>

                    <p className="text-base sm:text-lg text-blue-100/90 max-w-2xl leading-relaxed">
                      Resize passport photos and signatures to exact KB rules, compress or merge PDFs offline, check category age cutoffs, build ATS-friendly resumes, and open verified government portals without uploading a single document.
                    </p>

                    <div className="flex flex-wrap items-center gap-3.5 pt-1">
                      <button
                        type="button"
                        onClick={() => navigate('photo-tools', 'photo-resizer')}
                        className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-950 bg-white rounded-2xl shadow-xl shadow-black/20 hover:bg-blue-50 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ImageIcon className="w-4 h-4 text-blue-700" />
                        Open Photo &amp; PDF Tools
                        <ArrowRight className="w-4 h-4 text-blue-700" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('government-jobs')}
                        className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-white/10 border border-white/25 backdrop-blur-sm rounded-2xl hover:bg-white/20 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Briefcase className="w-4 h-4 text-sky-300" />
                        Browse Official Exam Portals
                      </button>
                    </div>

                    {/* Visual Trust Indicators */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                      {[
                        { icon: <Zap className="w-4 h-4 text-amber-300" />, label: '32 Free Tools', sub: 'Instant results' },
                        { icon: <Lock className="w-4 h-4 text-emerald-300" />, label: 'Zero Uploads', sub: 'Stays on device' },
                        { icon: <ShieldCheck className="w-4 h-4 text-sky-300" />, label: 'Verified Links', sub: 'Official .gov.in' },
                        { icon: <CheckCircle2 className="w-4 h-4 text-violet-300" />, label: 'No Login', sub: 'Open access' },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="p-3 rounded-2xl bg-white/[0.07] border border-white/10 backdrop-blur-sm"
                        >
                          <div className="flex items-center gap-2 text-xs font-bold text-white">
                            {item.icon}
                            <span>{item.label}</span>
                          </div>
                          <p className="text-[11px] text-blue-200/80 mt-0.5">{item.sub}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Abstract SaaS/EdTech Interactive Preview Visual (No Generic Stock Images) */}
                  <div className="lg:col-span-5">
                    <div className="relative rounded-[26px] bg-white/[0.08] border border-white/15 backdrop-blur-xl p-5 sm:p-6 shadow-2xl shadow-black/30 space-y-4">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                          <span className="text-xs font-bold font-display text-white">
                            Exam Readiness Workbench
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-blue-200 bg-white/10 px-2.5 py-0.5 rounded-md">
                          Client-Side Only
                        </span>
                      </div>

                      <div className="space-y-3">
                        <button
                          type="button"
                          onClick={() => navigate('photo-tools', 'photo-resizer')}
                          className="w-full text-left p-3.5 rounded-2xl bg-white text-slate-900 shadow-lg flex items-center justify-between gap-3 hover:scale-[1.01] transition-transform cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0">
                              <ImageIcon className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 truncate">UPSC / SSC Photo Preset</p>
                              <p className="text-[11px] font-mono text-slate-500 tabular-nums">350 × 450 px · 42.4 KB</p>
                            </div>
                          </div>
                          <span className="px-2 py-1 text-[10px] font-bold rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                            Ready
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => navigate('pdf-tools', 'pdf-merger')}
                          className="w-full text-left p-3.5 rounded-2xl bg-white/95 text-slate-900 shadow-lg flex items-center justify-between gap-3 hover:scale-[1.01] transition-transform cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 text-white flex items-center justify-center shrink-0">
                              <Layers className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 truncate">Marksheets &amp; ID Bundle</p>
                              <p className="text-[11px] font-mono text-slate-500 tabular-nums">3 Pages Merged · 184 KB PDF</p>
                            </div>
                          </div>
                          <span className="px-2 py-1 text-[10px] font-bold rounded-lg bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
                            A4 PDF
                          </span>
                        </button>

                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => navigate('calculators', 'age-calculator')}
                            className="p-3.5 rounded-2xl bg-white/10 border border-white/15 text-left hover:bg-white/15 transition-colors cursor-pointer"
                          >
                            <p className="text-[11px] text-blue-200">Age Cutoff Check</p>
                            <p className="text-sm font-bold font-mono text-white mt-0.5 tabular-nums">24Y 06M · Eligible</p>
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate('student-tools', 'resume-builder')}
                            className="p-3.5 rounded-2xl bg-white/10 border border-white/15 text-left hover:bg-white/15 transition-colors cursor-pointer"
                          >
                            <p className="text-[11px] text-blue-200">ATS Resume Export</p>
                            <p className="text-sm font-bold font-mono text-white mt-0.5 tabular-nums">Classic Navy · PDF</p>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Global Elevated Search Bar */}
                <div className="mt-10 pt-8 border-t border-white/15">
                  <div className="max-w-4xl mx-auto">
                    <label htmlFor="home-search" className="block text-xs font-semibold text-blue-200 mb-2.5 text-center sm:text-left">
                      Quick Search Across 32 Tools, Calculators, Government Portals, Results &amp; Scholarships
                    </label>
                    <div className="relative bg-white rounded-2xl p-1.5 shadow-2xl shadow-black/25 flex items-center">
                      <Search className="w-5 h-5 text-slate-400 ml-3.5 shrink-0 pointer-events-none" />
                      <input
                        id="home-search"
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search e.g. photo resizer, pdf merger, age calculator, resume, typing test, UPSC, SSC, scholarship..."
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-400"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Clear search"
                          className="mr-2 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {searchResults && (
                      <div className="mt-4 bg-white text-slate-900 border border-blue-200 rounded-2xl p-5 shadow-2xl space-y-4">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-slate-700 tabular-nums">
                            {searchResults.total} matching result{searchResults.total === 1 ? '' : 's'}
                          </p>
                          <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                          >
                            Clear Search
                          </button>
                        </div>

                        {searchResults.total === 0 ? (
                          <p className="text-sm text-slate-500">
                            No matching tools or official portals found. Try &ldquo;PDF&rdquo;, &ldquo;CGPA&rdquo;, &ldquo;Resume&rdquo;, or &ldquo;SSC&rdquo;.
                          </p>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {searchResults.tools.map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => {
                                  setSearchQuery('');
                                  navigate(t.page, t.subTool);
                                }}
                                className="p-3.5 text-left border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50/40 transition-colors cursor-pointer"
                              >
                                <p className="text-[11px] text-blue-700 font-semibold">{t.category}</p>
                                <p className="text-sm font-bold text-slate-900 mt-0.5">{t.name}</p>
                                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{t.description}</p>
                              </button>
                            ))}

                            {searchResults.jobs.map((j) => (
                              <a
                                key={j.id}
                                href={j.officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3.5 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50/40 transition-colors"
                              >
                                <p className="text-[11px] text-blue-700 font-semibold">Govt Jobs · {j.domain}</p>
                                <p className="text-sm font-bold text-slate-900 mt-0.5">{j.organization}</p>
                                <p className="text-xs text-slate-500 mt-1">{j.post}</p>
                              </a>
                            ))}

                            {searchResults.admitCards.map((a) => (
                              <a
                                key={a.id}
                                href={a.officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3.5 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50/40 transition-colors"
                              >
                                <p className="text-[11px] text-blue-700 font-semibold">Admit Card · {a.domain}</p>
                                <p className="text-sm font-bold text-slate-900 mt-0.5">{a.examName}</p>
                              </a>
                            ))}

                            {searchResults.results.map((r) => (
                              <a
                                key={r.id}
                                href={r.officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3.5 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50/40 transition-colors"
                              >
                                <p className="text-[11px] text-blue-700 font-semibold">{r.category} · {r.domain}</p>
                                <p className="text-sm font-bold text-slate-900 mt-0.5">{r.title}</p>
                              </a>
                            ))}

                            {searchResults.scholarships.map((s) => (
                              <a
                                key={s.id}
                                href={s.officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3.5 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50/40 transition-colors"
                              >
                                <p className="text-[11px] text-blue-700 font-semibold">{s.type} · {s.domain}</p>
                                <p className="text-sm font-bold text-slate-900 mt-0.5">{s.title}</p>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Popular Tools (3-Col Desktop / 2-Col Tablet / 1-Col Mobile Grid) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                <div>
                  <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
                    Popular Tools
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight mt-2">
                    Most Used Exam &amp; Student Utilities
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('sitemap')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 cursor-pointer"
                >
                  View All 32 Tools
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {popularTools.slice(0, 9).map((tool) => (
                  <ToolCard
                    key={tool.id}
                    id={tool.id}
                    name={tool.name}
                    category={tool.category}
                    description={tool.description}
                    onClick={() => navigate(tool.page, tool.subTool)}
                  />
                ))}
              </div>
            </section>

            {/* 3. Browse by Categories */}
            <section className="bg-white border-y border-slate-200/80 bg-grid-slate">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="mb-7 max-w-2xl">
                  <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-violet-50 text-violet-700 border border-violet-200/80">
                    Browse by Categories
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight mt-2">
                    Explore All Platform Hubs
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {[
                    {
                      page: 'photo-tools' as PageSlug,
                      title: 'Photo Tools',
                      count: '8 Local Image Tools',
                      desc: 'Photo Resizer, Signature Resizer, Compressor, Cropper, JPG/PNG, Image to PDF, Passport Maker.',
                      icon: <ImageIcon className="w-5 h-5 text-white" />,
                      gradient: 'from-blue-600 to-indigo-600 shadow-blue-600/25',
                      badge: 'bg-blue-50 text-blue-700 border-blue-200/80',
                    },
                    {
                      page: 'pdf-tools' as PageSlug,
                      title: 'PDF Tools',
                      count: '6 Document Tools',
                      desc: 'PDF Compressor, Merger, Splitter, Image to PDF, Page Preview, and PDF to Image.',
                      icon: <Layers className="w-5 h-5 text-white" />,
                      gradient: 'from-indigo-600 to-violet-600 shadow-indigo-600/25',
                      badge: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
                    },
                    {
                      page: 'calculators' as PageSlug,
                      title: 'Calculators',
                      count: '10 Precision Calculators',
                      desc: 'Age, Percentage, Marks, CGPA, GPA, Average, Date, Simple/Compound Interest, and EMI.',
                      icon: <Calculator className="w-5 h-5 text-white" />,
                      gradient: 'from-emerald-500 to-teal-600 shadow-emerald-500/25',
                      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
                    },
                    {
                      page: 'student-tools' as PageSlug,
                      title: 'Student Tools',
                      count: '8 Study & Career Tools',
                      desc: 'Resume Builder, Templates, Cover Letter, Word/Char Counter, Typing Test, Timetable, Planner.',
                      icon: <BookOpen className="w-5 h-5 text-white" />,
                      gradient: 'from-violet-600 to-purple-600 shadow-violet-600/25',
                      badge: 'bg-violet-50 text-violet-700 border-violet-200/80',
                    },
                    {
                      page: 'government-jobs' as PageSlug,
                      title: 'Govt Jobs & Exam Forms',
                      count: 'Official Portals Only',
                      desc: 'Central, State, Railway, Banking, Police & Teaching official recruitment directories.',
                      icon: <Briefcase className="w-5 h-5 text-white" />,
                      gradient: 'from-sky-500 to-blue-600 shadow-sky-500/25',
                      badge: 'bg-sky-50 text-sky-700 border-sky-200/80',
                    },
                    {
                      page: 'scholarships' as PageSlug,
                      title: 'Scholarships',
                      count: 'Govt, State & Private',
                      desc: 'NSP, AICTE Pragati/Saksham, State portals, and verified private foundation scholarships.',
                      icon: <GraduationCap className="w-5 h-5 text-white" />,
                      gradient: 'from-amber-500 to-orange-600 shadow-amber-500/25',
                      badge: 'bg-amber-50 text-amber-800 border-amber-200/80',
                    },
                  ].map((cat) => (
                    <button
                      key={cat.page}
                      type="button"
                      onClick={() => navigate(cat.page)}
                      className="group text-left p-6 bg-white border border-slate-200/90 rounded-[20px] shadow-sm hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/[0.06] transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <div
                            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.gradient} shadow-md flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}
                          >
                            {cat.icon}
                          </div>
                          <span
                            className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border ${cat.badge}`}
                          >
                            {cat.count}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-extrabold font-display text-slate-900 group-hover:text-blue-800 transition-colors">
                            {cat.title}
                          </h3>
                          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{cat.desc}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                        Open Hub
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. Photo & PDF Tools Showcase */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                <div>
                  <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200/80">
                    Photo &amp; PDF Studio
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight mt-2">
                    Exam-Ready Document Formatting
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('photo-tools')}
                    className="text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                  >
                    All Photo Tools →
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('pdf-tools')}
                    className="text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
                  >
                    All PDF Tools →
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {photoAndPdfTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    id={tool.id}
                    name={tool.name}
                    category={tool.category}
                    description={tool.description}
                    onClick={() => navigate(tool.page, tool.subTool)}
                  />
                ))}
              </div>
            </section>

            {/* 5. Latest Government Jobs, Admit Cards & Results */}
            <section className="bg-white border-y border-slate-200/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
                {/* Latest Government Jobs */}
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-emerald-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Verified Official Portals · {LAST_VERIFIED_DATE}
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-2">
                        Latest Government Jobs
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('government-jobs')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                    >
                      Open Full Jobs Directory <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {GOVERNMENT_JOBS_DATA.slice(0, 4).map((job) => (
                      <a
                        key={job.id}
                        href={job.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group p-5 bg-slate-50/70 border border-slate-200/90 rounded-[20px] hover:bg-white hover:border-blue-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/[0.06] transition-all flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
                              {job.sector}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              Official
                            </span>
                          </div>
                          <h3 className="text-base font-bold font-display text-slate-900 group-hover:text-blue-800 transition-colors">
                            {job.organization}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">{job.post}</p>
                        </div>
                        <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs text-slate-500">
                          <span className="font-mono font-medium">{job.domain}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-blue-700" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Admit Cards & Exam Results */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-slate-50/60 border border-slate-200/90 rounded-[22px] p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3 mb-4 pb-3.5 border-b border-slate-200/80">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm flex items-center justify-center shrink-0">
                          <FileCheck2 className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold text-indigo-700">Official Gateways</p>
                          <h2 className="text-xl font-extrabold font-display text-slate-900">Admit Cards</h2>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('admit-cards')}
                        className="text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                      >
                        View All →
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {ADMIT_CARDS_DATA.slice(0, 4).map((card) => (
                        <a
                          key={card.id}
                          href={card.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3.5 bg-white border border-slate-200/80 rounded-2xl flex items-center justify-between gap-3 hover:border-indigo-300 hover:shadow-md transition-all"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">{card.examName}</p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {card.authority} · <span className="font-mono text-indigo-700">{card.domain}</span>
                            </p>
                          </div>
                          <ExternalLink className="w-4 h-4 text-indigo-600 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-50/60 border border-slate-200/90 rounded-[22px] p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3 mb-4 pb-3.5 border-b border-slate-200/80">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm flex items-center justify-center shrink-0">
                          <Award className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold text-emerald-700">Boards, Universities &amp; Govt</p>
                          <h2 className="text-xl font-extrabold font-display text-slate-900">Exam Results</h2>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('exam-results')}
                        className="text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                      >
                        View All →
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {EXAM_RESULTS_DATA.slice(0, 4).map((res) => (
                        <a
                          key={res.id}
                          href={res.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3.5 bg-white border border-slate-200/80 rounded-2xl flex items-center justify-between gap-3 hover:border-emerald-300 hover:shadow-md transition-all"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">{res.title}</p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {res.category} · <span className="font-mono text-emerald-700">{res.domain}</span>
                            </p>
                          </div>
                          <ExternalLink className="w-4 h-4 text-emerald-600 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Scholarships & Popular Exams */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
              {/* Scholarships */}
              <div>
                <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                  <div>
                    <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-violet-50 text-violet-700 border border-violet-200/80">
                      Financial Aid &amp; Fellowships
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-2">
                      Verified Scholarship Portals
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('scholarships')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                  >
                    Explore All Scholarships <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {SCHOLARSHIPS_DATA.slice(0, 3).map((sch) => (
                    <a
                      key={sch.id}
                      href={sch.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white border border-slate-200/90 rounded-[20px] p-6 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-blue-950/[0.06] transition-all flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-violet-50 text-violet-700 border border-violet-200/80">
                            {sch.type}
                          </span>
                          <GraduationCap className="w-4 h-4 text-violet-600" />
                        </div>
                        <h3 className="text-lg font-extrabold font-display text-slate-900 group-hover:text-violet-800 transition-colors">
                          {sch.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{sch.eligibility}</p>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono font-semibold text-blue-700">
                        <span>{sch.domain}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Popular Exams Upload Rules */}
              <div>
                <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                  <div>
                    <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
                      Exam Specifications
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-2">
                      Popular Exams &amp; Upload Presets
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('exam-forms')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                  >
                    View Exam Form Guides <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {POPULAR_EXAMS_DATA.map((ex) => (
                    <div
                      key={ex.id}
                      className="bg-white border border-slate-200/90 rounded-[20px] p-5 space-y-3.5 shadow-sm hover:border-blue-300 hover:shadow-lg transition-all"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-extrabold font-display text-slate-900">{ex.name}</h3>
                          <p className="text-xs text-slate-500 mt-0.5">{ex.conductor}</p>
                        </div>
                        <a
                          href={ex.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${ex.name} official portal`}
                          className="p-2 text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                      <div className="text-xs text-slate-600 space-y-1 p-3 rounded-xl bg-slate-50 border border-slate-200/70 font-mono tabular-nums">
                        <p>Photo: {ex.photoSpec}</p>
                        <p>Sign: {ex.signatureSpec}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => navigate('photo-tools', 'photo-resizer')}
                          className="flex-1 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/70 rounded-xl hover:bg-blue-100 cursor-pointer"
                        >
                          Resize Photo
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('photo-tools', 'signature-resizer')}
                          className="flex-1 py-2 text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-200/70 rounded-xl hover:bg-violet-100 cursor-pointer"
                        >
                          Resize Sign
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 7. How It Works */}
            <section className="bg-white border-y border-slate-200/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                    How It Works
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight mt-2">
                    Form-Ready Documents in 3 Simple Steps
                  </h2>
                  <p className="text-sm text-slate-600 mt-2">
                    Zero accounts, zero server uploads, and instant official portal access.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      step: '01',
                      title: 'Choose a Tool or Exam Preset',
                      desc: 'Pick UPSC, SSC, NTA, IBPS, or RRB dimensions—or open any PDF, calculator, or resume utility.',
                      icon: <Search className="w-5 h-5 text-white" />,
                      gradient: 'from-blue-600 to-indigo-600',
                    },
                    {
                      step: '02',
                      title: 'Process Locally in Your Browser',
                      desc: 'Your photos, signatures, and marksheets never leave your device—everything runs offline inside your tab.',
                      icon: <Upload className="w-5 h-5 text-white" />,
                      gradient: 'from-violet-600 to-purple-600',
                    },
                    {
                      step: '03',
                      title: 'Download & Apply Officially',
                      desc: 'Save exact-KB JPG/PNG/PDF files and jump directly to verified .gov.in and university portals.',
                      icon: <CheckCircle2 className="w-5 h-5 text-white" />,
                      gradient: 'from-emerald-500 to-teal-600',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="p-6 bg-slate-50/70 border border-slate-200/90 rounded-[22px] space-y-4 hover:bg-white hover:shadow-lg transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} shadow-md flex items-center justify-center`}
                        >
                          {item.icon}
                        </div>
                        <span className="text-2xl font-extrabold font-mono text-slate-200">{item.step}</span>
                      </div>
                      <h3 className="text-lg font-extrabold font-display text-slate-900">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 8. Modern FAQ Accordion */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <div className="text-center mb-8">
                <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
                  Frequently Asked Questions
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-2">
                  Answers for Students &amp; Applicants
                </h2>
              </div>

              <div className="space-y-3">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`rounded-2xl border bg-white transition-all ${
                        isOpen
                          ? 'border-blue-300 shadow-lg shadow-blue-950/[0.04]'
                          : 'border-slate-200/90 hover:border-slate-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold font-display text-slate-900">
                          {faq.question}
                        </span>
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          />
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 9. Newsletter Section with Privacy Notice */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
              <div className="relative overflow-hidden bg-gradient-to-br from-[#0B1120] via-[#172554] to-[#3730A3] text-white rounded-[28px] p-6 sm:p-10 shadow-2xl shadow-blue-950/20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-6 space-y-2.5">
                  <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-white/10 border border-white/15 text-blue-200">
                    Official Digest Updates
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
                    Get Exam Utility &amp; Official Portal Updates
                  </h2>
                  <p className="text-sm text-blue-100/90 leading-relaxed">
                    Receive verified portal links and new tool presets. We never ask for your Aadhaar, phone number, or exam passwords, and we never sell student emails.
                  </p>
                </div>

                <div className="lg:col-span-6">
                  {newsletterSuccess ? (
                    <div className="p-5 bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="text-xs text-blue-100 leading-relaxed">
                        <p className="font-bold text-white">Subscription Preference Validated</p>
                        <p className="mt-1">
                          Email <strong>{newsletterEmail}</strong> was validated locally. Note: When hosted as a pure static site on GitHub Pages, connect a mailing provider form endpoint (see README.md) to deliver automated emails.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="space-y-3" noValidate>
                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          type="email"
                          required
                          value={newsletterEmail}
                          onChange={(e) => setNewsletterEmail(e.target.value)}
                          placeholder="Enter your email address"
                          aria-label="Email address for updates"
                          className="flex-1 px-4 py-3 text-sm text-slate-900 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <button
                          type="submit"
                          className="px-6 py-3 text-sm font-bold text-slate-950 bg-white rounded-xl hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Subscribe
                        </button>
                      </div>
                      <label className="flex items-start gap-2 text-xs text-blue-200 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newsletterConsent}
                          onChange={(e) => setNewsletterConsent(e.target.checked)}
                          className="mt-0.5 rounded border-blue-400"
                        />
                        <span>
                          I agree to the{' '}
                          <button
                            type="button"
                            onClick={() => navigate('privacy-policy')}
                            className="underline text-white cursor-pointer"
                          >
                            Privacy Policy
                          </button>
                          . Only verified official portal notices are shared.
                        </span>
                      </label>
                      {newsletterError && (
                        <p className="text-xs text-amber-300">{newsletterError}</p>
                      )}
                    </form>
                  )}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Tool Suites & Portal Pages */}
        {page === 'photo-tools' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
            <header className="space-y-2">
              <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
                Photo Tools · 100% Browser-Local
              </span>
              <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
                Photo Resizer, Signature Cleaner, Cropper &amp; Passport Maker
              </h1>
              <p className="text-sm text-slate-600 max-w-2xl">
                Prepare exact exam-form photographs, signatures, compressed scans, and printable passport sheets locally in your browser without uploading personal images.
              </p>
            </header>
            <PhotoToolsSuite
              activeTool={photoTool}
              onSelectTool={(t) => navigate('photo-tools', t)}
            />
          </section>
        )}

        {page === 'pdf-tools' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
            <header className="space-y-2">
              <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200/80">
                PDF Tools · 100% Browser-Local
              </span>
              <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
                PDF Compressor, Merger, Splitter, Preview &amp; Converter
              </h1>
              <p className="text-sm text-slate-600 max-w-2xl">
                Compress, merge, split, preview pages, convert images to PDF, or export PDF pages as PNG/JPG directly on your device.
              </p>
            </header>
            <PdfToolsSuite
              activeTool={pdfTool}
              onSelectTool={(t) => navigate('pdf-tools', t)}
            />
          </section>
        )}

        {page === 'calculators' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
            <header className="space-y-2">
              <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                Academic &amp; Finance Calculators
              </span>
              <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
                Age, Percentage, Marks, CGPA, GPA, Date &amp; Loan Calculators
              </h1>
              <p className="text-sm text-slate-600 max-w-2xl">
                Verify exam cutoff age with category relaxation, convert board marks or CGPA, compute semester GPA, and plan education loan EMIs.
              </p>
            </header>
            <CalculatorsSuite
              activeTool={calcTool}
              onSelectTool={(t) => navigate('calculators', t)}
            />
          </section>
        )}

        {page === 'student-tools' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
            <header className="space-y-2">
              <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-violet-50 text-violet-700 border border-violet-200/80">
                Student Career &amp; Study Suite
              </span>
              <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
                Resume Builder, Cover Letters, Typing Speed Test &amp; Study Planner
              </h1>
              <p className="text-sm text-slate-600 max-w-2xl">
                Build ATS-friendly PDF resumes, customize offline cover letters, practice SSC/RRB typing speed, track word limits, and organize your syllabus.
              </p>
            </header>
            <StudentToolsSuite
              activeTool={studentTool}
              onSelectTool={(t) => navigate('student-tools', t)}
            />
          </section>
        )}

        {isPortalPage && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
            <header className="space-y-2">
              <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
                {page === 'government-jobs' && 'Recruitment Directory'}
                {page === 'admit-cards' && 'Official Hall Tickets'}
                {page === 'exam-results' && 'Official Scorecards & Merit Lists'}
                {page === 'exam-forms' && 'Application Guides'}
                {page === 'scholarships' && 'Financial Aid & Fellowships'}
              </span>
              <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
                {page === 'government-jobs' && 'Government Jobs — Central, State, Railway, Banking, Police & Teaching'}
                {page === 'admit-cards' && 'Admit Cards & Exam-Day Instructions'}
                {page === 'exam-results' && 'Exam Results — Board, University & Government Exams'}
                {page === 'exam-forms' && 'Exam Forms — Eligibility, Documents, Fees & Official Links'}
                {page === 'scholarships' && 'Scholarships — Government, State & Private Portals'}
              </h1>
            </header>

            {page === 'government-jobs' && <GovernmentJobsPage onOpenTool={navigate} />}
            {page === 'admit-cards' && <AdmitCardsPage />}
            {page === 'exam-results' && <ExamResultsPage />}
            {page === 'exam-forms' && <ExamFormsPage onOpenTool={navigate} />}
            {page === 'scholarships' && <ScholarshipsPage />}
          </section>
        )}

        {(page === 'about' ||
          page === 'contact' ||
          page === 'privacy-policy' ||
          page === 'terms' ||
          page === 'disclaimer' ||
          page === 'copyright' ||
          page === 'sitemap' ||
          page === 'faq') && (
          <InfoPages page={page as InfoPageSlug} onNavigate={navigate} />
        )}
      </main>

      {/* Professional Deep Navy Footer */}
      <footer className="bg-[#0B1120] text-slate-300 border-t border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 space-y-3">
              <div className="inline-flex items-center gap-2.5 text-lg font-extrabold font-display text-white">
                <BrandLogo darkBg />
                <span>ExamFormTools</span>
              </div>
              <p className="text-xs font-semibold text-blue-300">Everything for Your Exams.</p>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                A privacy-first student utility platform for Indian students and government job applicants. Every image, PDF, and resume tool executes locally in your browser.
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold text-white uppercase tracking-wider">Tool Suites</p>
              <ul className="space-y-2 text-xs">
                <li>
                  <button type="button" onClick={() => navigate('photo-tools')} className="hover:text-white cursor-pointer">
                    Photo Tools (8)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('pdf-tools')} className="hover:text-white cursor-pointer">
                    PDF Tools (6)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('calculators')} className="hover:text-white cursor-pointer">
                    Calculators (10)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('student-tools')} className="hover:text-white cursor-pointer">
                    Student Tools (8)
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold text-white uppercase tracking-wider">Official Portals</p>
              <ul className="space-y-2 text-xs">
                <li>
                  <button type="button" onClick={() => navigate('government-jobs')} className="hover:text-white cursor-pointer">
                    Government Jobs
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('admit-cards')} className="hover:text-white cursor-pointer">
                    Admit Cards
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('exam-results')} className="hover:text-white cursor-pointer">
                    Exam Results
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('exam-forms')} className="hover:text-white cursor-pointer">
                    Exam Forms
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('scholarships')} className="hover:text-white cursor-pointer">
                    Scholarships
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold text-white uppercase tracking-wider">Information &amp; Legal</p>
              <ul className="space-y-2 text-xs">
                {(
                  [
                    ['about', 'About Us'],
                    ['contact', 'Contact Us'],
                    ['privacy-policy', 'Privacy Policy'],
                    ['terms', 'Terms & Conditions'],
                    ['disclaimer', 'Disclaimer'],
                    ['copyright', 'Copyright Policy'],
                    ['sitemap', 'Sitemap'],
                    ['faq', 'FAQ'],
                  ] as const
                ).map(([slug, label]) => (
                  <li key={slug}>
                    <button
                      type="button"
                      onClick={() => navigate(slug)}
                      className="hover:text-white cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} ExamFormTools. All files are processed locally in your browser.</p>
            <p>Independent utility portal — not affiliated with UPSC, SSC, NTA, IBPS, or any government body.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
