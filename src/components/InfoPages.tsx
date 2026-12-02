import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Globe,
  HelpCircle,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { PageSlug } from '../types/routes';
import { ALL_TOOLS_DIRECTORY, FAQ_ITEMS } from '../data/contentRegistry';

export type InfoPageSlug =
  | 'about'
  | 'contact'
  | 'privacy-policy'
  | 'terms'
  | 'disclaimer'
  | 'copyright'
  | 'sitemap'
  | 'faq';

interface InfoPagesProps {
  page: InfoPageSlug;
  onNavigate: (page: PageSlug, subTool?: string) => void;
}

const INFO_NAV: { id: InfoPageSlug; label: string }[] = [
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'disclaimer', label: 'Disclaimer' },
  { id: 'copyright', label: 'Copyright Policy' },
  { id: 'sitemap', label: 'Sitemap' },
  { id: 'faq', label: 'FAQ' },
];

export const InfoPages: React.FC<InfoPagesProps> = ({ page, onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tool Preset Suggestion');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setFormError('Please enter at least 10 characters in your message.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50/80 border border-blue-200/80 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="flex flex-wrap gap-1.5">
          {INFO_NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                page === item.id
                  ? 'bg-gradient-to-r from-blue-700 to-indigo-600 text-white border-transparent shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {page === 'about' && (
        <article className="space-y-6">
          <header className="space-y-2.5 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white rounded-[24px] p-6 sm:p-8 shadow-xl shadow-blue-950/10">
            <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-white/10 border border-white/15 text-blue-200">
              About ExamFormTools
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
              Everything for Your Exams — Built for Privacy and Clarity
            </h1>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-3xl">
              ExamFormTools is an independent student utility platform built specifically for Indian school/college students, competitive exam aspirants, and government job applicants.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 bg-white border border-slate-200/90 rounded-[20px] shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold font-display text-slate-900">100% Browser-Local Document Tools</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whether resizing passport photographs, cleaning signature scans, merging marksheets into PDF, or preparing a fresher resume, every operation executes locally in your browser without uploading personal records to external servers.
              </p>
            </div>
            <div className="p-6 bg-white border border-slate-200/90 rounded-[20px] shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold font-display text-slate-900">Verified Official Portal Directory</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our admin-managed directory for Jobs, Admit Cards, Results, Exam Forms, and Scholarships avoids unverified rumors and links directly to official government and institutional portals.
              </p>
            </div>
          </div>
        </article>
      )}

      {page === 'contact' && (
        <section className="space-y-6">
          <header className="space-y-2">
            <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
              Contact Us
            </span>
            <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Report an Official Link or Suggest a Tool Preset
            </h1>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 p-6 bg-gradient-to-br from-slate-50 to-blue-50/40 border border-slate-200/90 rounded-[20px] space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Support Contact</p>
                  <a href="mailto:support@examformtools.in" className="text-sm font-bold text-blue-700 hover:underline">
                    support@examformtools.in
                  </a>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                For static deployments without a backend mail relay, this form validates your inquiry locally and gives instant confirmation. Never send Aadhaar numbers, passwords, or admit card PDFs via contact forms.
              </p>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-[20px] p-6 shadow-sm">
              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h2 className="text-lg font-extrabold font-display text-slate-900">Message Validated &amp; Prepared</h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, {name}. Because this edition runs as a zero-backend static site, please email urgent link updates directly to support@examformtools.in.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-4 py-2 text-xs font-semibold bg-gradient-to-r from-blue-700 to-indigo-600 text-white rounded-xl cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-topic" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Subject
                    </label>
                    <select
                      id="c-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <option>Tool Preset Suggestion</option>
                      <option>Official Link Correction</option>
                      <option>Bug / Compatibility Report</option>
                      <option>General Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-md hover:from-blue-800 hover:to-indigo-700 cursor-pointer"
                  >
                    Submit Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      {page === 'privacy-policy' && (
        <article className="bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-8 shadow-sm space-y-5 text-sm text-slate-700 leading-relaxed">
          <header className="space-y-2">
            <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
              Privacy Policy
            </span>
            <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Privacy-First Local Document Processing
            </h1>
          </header>
          <div className="p-4 bg-gradient-to-r from-blue-50 to-emerald-50/70 border border-blue-200/80 rounded-2xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
            <p className="text-blue-950 font-medium">
              ExamFormTools does not upload, store, or transmit your photographs, signatures, PDFs, marksheets, or resumes to external servers.
            </p>
          </div>
          <p>
            <strong>1. Local Processing:</strong> Photo Tools, PDF Tools, Calculators, Resume Builder, Typing Test, Timetable Maker, and Exam Planner run strictly inside your web browser.
          </p>
          <p>
            <strong>2. Browser Storage:</strong> Only your optional Study Timetable and Exam Preparation Planner entries are saved locally in your browser&apos;s <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> for convenience, and you can clear them anytime.
          </p>
          <p>
            <strong>3. Zero Sensitive Data Collection:</strong> ExamFormTools never asks for Aadhaar numbers, bank credentials, passwords, or compulsory account creation.
          </p>
        </article>
      )}

      {page === 'terms' && (
        <article className="bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-8 shadow-sm space-y-5 text-sm text-slate-700 leading-relaxed">
          <header className="space-y-2">
            <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
              Terms and Conditions
            </span>
            <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Terms of Use
            </h1>
          </header>
          <p>
            By using ExamFormTools, you agree to use the provided browser utilities and official portal directory solely for lawful personal, academic, and career preparation purposes.
          </p>
          <p>
            <strong>Verification Responsibility:</strong> You remain responsible for verifying final photo/signature specifications, eligibility rules, age cutoffs, and application deadlines directly against the official examination notification PDF published by the conducting authority.
          </p>
          <p>
            <strong>Service Availability:</strong> All utilities are provided free of charge &ldquo;as is&rdquo; without commercial warranty.
          </p>
        </article>
      )}

      {page === 'disclaimer' && (
        <article className="bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-8 shadow-sm space-y-5 text-sm text-slate-700 leading-relaxed">
          <header className="space-y-2">
            <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-amber-50 text-amber-800 border border-amber-200/80">
              Disclaimer
            </span>
            <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Non-Affiliation &amp; Official Source Policy
            </h1>
          </header>
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl font-medium text-slate-900">
            ExamFormTools is an independent educational and document-formatting website. It is NOT affiliated with, endorsed by, or connected to UPSC, SSC, IBPS, SBI, RRB, NTA, CBSE, CISCE, AICTE, UGC, or any Central or State Government agency.
          </div>
          <p>
            We never invent job vacancies, application deadlines, or unofficial result claims. External links point directly to official government, statutory board, or established scholarship portals.
          </p>
        </article>
      )}

      {page === 'copyright' && (
        <article className="bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-8 shadow-sm space-y-5 text-sm text-slate-700 leading-relaxed">
          <header className="space-y-2">
            <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
              Copyright Policy
            </span>
            <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Copyright &amp; Trademark Notice
            </h1>
          </header>
          <p>
            All ExamFormTools interface design, custom source code, and original guides belong to ExamFormTools. User-uploaded photographs, signatures, and generated resumes remain 100% the property of the user.
          </p>
          <p>
            Names of government commissions, boards, and examinations (such as UPSC, SSC, IBPS, NTA, CBSE, RRB) are used strictly for descriptive identification and belong to their respective official bodies.
          </p>
        </article>
      )}

      {page === 'sitemap' && (
        <section className="space-y-6">
          <header className="space-y-2">
            <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
              HTML Sitemap
            </span>
            <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Complete Site Navigation Directory
            </h1>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 border border-slate-200/90 rounded-[20px] bg-white shadow-sm space-y-3">
              <h2 className="text-sm font-extrabold font-display text-slate-900 uppercase tracking-wider">Main Sections</h2>
              <ul className="space-y-2 text-xs text-blue-700 font-medium">
                {(
                  [
                    ['home', 'Home Page'],
                    ['photo-tools', 'Photo Tools (8 Tools)'],
                    ['pdf-tools', 'PDF Tools (6 Tools)'],
                    ['calculators', 'Calculators (10 Tools)'],
                    ['student-tools', 'Student Tools (8 Tools)'],
                    ['government-jobs', 'Government Jobs'],
                    ['admit-cards', 'Admit Cards'],
                    ['exam-results', 'Exam Results'],
                    ['exam-forms', 'Exam Forms'],
                    ['scholarships', 'Scholarships'],
                  ] as const
                ).map(([slug, label]) => (
                  <li key={slug}>
                    <button
                      type="button"
                      onClick={() => onNavigate(slug)}
                      className="hover:underline cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 border border-slate-200/90 rounded-[20px] bg-white shadow-sm space-y-3">
              <h2 className="text-sm font-extrabold font-display text-slate-900 uppercase tracking-wider">All Browser Utilities</h2>
              <ul className="space-y-2 text-xs text-blue-700 font-medium">
                {ALL_TOOLS_DIRECTORY.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(t.page, t.subTool)}
                      className="hover:underline cursor-pointer text-left"
                    >
                      {t.name} <span className="text-slate-400 font-normal">({t.category})</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 border border-slate-200/90 rounded-[20px] bg-white shadow-sm space-y-3">
              <h2 className="text-sm font-extrabold font-display text-slate-900 uppercase tracking-wider">Information &amp; Policies</h2>
              <ul className="space-y-2 text-xs text-blue-700 font-medium">
                {INFO_NAV.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="hover:underline cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {page === 'faq' && (
        <section className="space-y-6">
          <header className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-violet-50 text-violet-700 border border-violet-200/80">
              <HelpCircle className="w-3.5 h-3.5" />
              Help Center
            </span>
            <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h1>
          </header>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all bg-white ${
                    isOpen ? 'border-blue-300 shadow-md shadow-blue-950/[0.04]' : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold font-display text-slate-900">{faq.question}</span>
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
