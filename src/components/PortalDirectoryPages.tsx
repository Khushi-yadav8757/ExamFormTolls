import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileText,
  GraduationCap,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  ADMIT_CARDS_DATA,
  EXAM_FORMS_DATA,
  EXAM_RESULTS_DATA,
  GOVERNMENT_JOBS_DATA,
  JobSector,
  LAST_VERIFIED_DATE,
  ResultCategory,
  SCHOLARSHIPS_DATA,
  ScholarshipType,
} from '../data/contentRegistry';
import { PageSlug } from '../types/routes';

const RegistryBanner: React.FC<{ sectionName: string }> = ({ sectionName }) => (
  <div className="bg-gradient-to-r from-blue-50/90 via-indigo-50/60 to-violet-50/70 border border-blue-200/80 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 shadow-xs">
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 to-indigo-600 text-white shadow-sm flex items-center justify-center shrink-0">
      <ShieldCheck className="w-5 h-5" />
    </div>
    <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <strong className="font-bold text-slate-900">
          Admin-Managed Official {sectionName} Directory
        </strong>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-mono font-semibold rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Verified {LAST_VERIFIED_DATE}
        </span>
      </div>
      Live third-party scraping is not used; every link opens the authentic official government or institutional website so you verify exact dates and PDFs at the source.
    </div>
  </div>
);

function getSectorBadgeClass(sector: JobSector): string {
  switch (sector) {
    case 'Central Government':
      return 'bg-blue-50 text-blue-700 border-blue-200/80';
    case 'Railway':
      return 'bg-indigo-50 text-indigo-700 border-indigo-200/80';
    case 'Banking':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200/80';
    case 'State Government':
      return 'bg-violet-50 text-violet-700 border-violet-200/80';
    case 'Police':
      return 'bg-amber-50 text-amber-800 border-amber-200/80';
    case 'Teaching':
      return 'bg-cyan-50 text-cyan-700 border-cyan-200/80';
  }
}

/* ---------------- 6. Government Jobs Page ---------------- */
export const GovernmentJobsPage: React.FC<{ onOpenTool: (page: PageSlug, sub?: string) => void }> = ({
  onOpenTool,
}) => {
  const [sector, setSector] = useState<'All' | JobSector>('All');
  const [query, setQuery] = useState('');

  const sectors: ('All' | JobSector)[] = [
    'All',
    'Central Government',
    'State Government',
    'Railway',
    'Banking',
    'Police',
    'Teaching',
  ];

  const filtered = GOVERNMENT_JOBS_DATA.filter((item) => {
    const matchSector = sector === 'All' || item.sector === sector;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.organization.toLowerCase().includes(q) ||
      item.post.toLowerCase().includes(q) ||
      item.sector.toLowerCase().includes(q) ||
      item.eligibility.toLowerCase().includes(q);
    return matchSector && matchQ;
  });

  return (
    <div className="space-y-6">
      <RegistryBanner sectionName="Government Jobs" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          {sectors.map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setSector(sec)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                sector === sec
                  ? 'bg-gradient-to-r from-blue-700 to-indigo-600 text-white border-transparent shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-white'
              }`}
            >
              {sec === 'All' ? 'All Sectors' : `${sec} Jobs`}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by UPSC, SSC, Railway, Bank..."
            aria-label="Filter government jobs"
            className="w-full pl-9 pr-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center border border-slate-200 rounded-[20px] bg-white shadow-xs">
          <p className="text-base font-bold font-display text-slate-900">No job portals match your filter</p>
          <p className="text-xs text-slate-500 mt-1">Try clearing the sector filter or searching a broader keyword.</p>
          <button
            type="button"
            onClick={() => {
              setSector('All');
              setQuery('');
            }}
            className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((job) => (
            <article
              key={job.id}
              className="group bg-white border border-slate-200/90 rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/[0.06] transition-all duration-200"
            >
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg border ${getSectorBadgeClass(job.sector)}`}
                  >
                    {job.sector}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono font-medium rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/70 tabular-nums">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Verified {job.lastVerified}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold font-display text-slate-900 group-hover:text-blue-800 transition-colors">
                      {job.organization}
                    </h2>
                    <p className="text-sm font-medium text-slate-600 mt-0.5">{job.post}</p>
                  </div>
                </div>

                <dl className="space-y-2 text-xs text-slate-600 pt-3 border-t border-slate-100">
                  <div>
                    <dt className="inline font-semibold text-slate-800">Vacancies: </dt>
                    <dd className="inline">{job.vacancies}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-slate-800">Eligibility: </dt>
                    <dd className="inline">{job.eligibility}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-slate-800">Application Fee: </dt>
                    <dd className="inline">{job.applicationFee}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-slate-800">Important Dates: </dt>
                    <dd className="inline">{job.importantDates}</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenTool('photo-tools', 'photo-resizer')}
                  className="text-xs font-semibold text-slate-600 hover:text-blue-700 cursor-pointer"
                >
                  Prepare Photo &amp; Sign →
                </button>
                <div className="flex items-center gap-2">
                  <a
                    href={job.notificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/80 rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    Notices
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={job.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-sm hover:from-blue-800 hover:to-indigo-700 transition-all"
                  >
                    Official ({job.domain})
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------------- 7. Admit Cards Page ---------------- */
export const AdmitCardsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const filtered = ADMIT_CARDS_DATA.filter((a) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      a.examName.toLowerCase().includes(q) ||
      a.authority.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <RegistryBanner sectionName="Admit Card" />

      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs">
        <p className="text-sm text-slate-600 font-medium">
          Select your examination authority below to access official e-Admit Card / Call Letter download portals.
        </p>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search UPSC, SSC, NTA, IBPS, RRB..."
            aria-label="Filter admit cards"
            className="w-full pl-9 pr-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((card) => (
          <article
            key={card.id}
            className="group bg-white border border-slate-200/90 rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/[0.06] transition-all duration-200"
          >
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg border bg-indigo-50 text-indigo-700 border-indigo-200/80">
                  {card.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-lg tabular-nums">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Verified {card.lastVerified}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold font-display text-slate-900 group-hover:text-blue-800 transition-colors">
                    {card.examName}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">{card.authority}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-800 mb-1.5">Important Exam-Day Instructions</p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 leading-relaxed">
                  {card.instructions.map((inst, i) => (
                    <li key={i}>{inst}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-xs font-mono font-medium text-slate-500">{card.domain}</span>
              <a
                href={card.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-sm hover:from-blue-800 hover:to-indigo-700 transition-all"
              >
                Download on Official Portal
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 8. Exam Results Page ---------------- */
export const ExamResultsPage: React.FC = () => {
  const [cat, setCat] = useState<'All' | ResultCategory>('All');
  const categories: ('All' | ResultCategory)[] = [
    'All',
    'Board Results',
    'University Results',
    'Government Exam Results',
  ];

  const filtered = EXAM_RESULTS_DATA.filter((r) => cat === 'All' || r.category === cat);

  return (
    <div className="space-y-6">
      <RegistryBanner sectionName="Exam Results" />

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
              cat === c
                ? 'bg-gradient-to-r from-blue-700 to-indigo-600 text-white border-transparent shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            {c === 'All' ? 'All Results' : c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((res) => (
          <article
            key={res.id}
            className="group bg-white border border-slate-200/90 rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/[0.06] transition-all duration-200"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg border bg-emerald-50 text-emerald-700 border-emerald-200/80">
                  {res.category}
                </span>
                <span className="text-[11px] font-mono text-slate-500 tabular-nums">{res.lastVerified}</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold font-display text-slate-900 group-hover:text-blue-800 transition-colors">
                    {res.title}
                  </h2>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{res.authority}</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{res.details}</p>
            </div>
            <a
              href={res.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200/80 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <span>Open Official Result ({res.domain})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 9. Exam Forms Page ---------------- */
export const ExamFormsPage: React.FC<{ onOpenTool: (page: PageSlug, sub?: string) => void }> = ({
  onOpenTool,
}) => {
  return (
    <div className="space-y-6">
      <RegistryBanner sectionName="Exam Forms" />

      <div className="space-y-5">
        {EXAM_FORMS_DATA.map((form) => (
          <article
            key={form.id}
            className="bg-white border border-slate-200/90 rounded-[20px] p-5 sm:p-7 space-y-5 shadow-sm hover:border-blue-300 hover:shadow-lg transition-all"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-blue-700">{form.authority}</p>
                  <h2 className="text-xl font-extrabold font-display text-slate-900 mt-0.5">{form.examName}</h2>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-mono font-semibold rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/70 tabular-nums">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified {form.lastVerified}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 text-xs">
              <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-2">
                <h3 className="font-bold text-slate-900 text-sm">Eligibility &amp; Fee Summary</h3>
                <p className="text-slate-600 leading-relaxed">
                  <strong>Eligibility:</strong> {form.eligibility}
                </p>
                <p className="text-slate-600 leading-relaxed">
                  <strong>Application Fee:</strong> {form.applicationFee}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-2">
                <h3 className="font-bold text-slate-900 text-sm">Required Documents</h3>
                <ul className="list-disc pl-4 space-y-1 text-slate-600">
                  {form.requiredDocuments.map((doc, i) => (
                    <li key={i}>{doc}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-2">
                <h3 className="font-bold text-slate-900 text-sm">Application Process Steps</h3>
                <ol className="list-decimal pl-4 space-y-1 text-slate-600">
                  {form.processSteps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onOpenTool('photo-tools', 'photo-resizer')}
                  className="px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/70 rounded-xl hover:bg-blue-100 cursor-pointer"
                >
                  Open Photo Resizer
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTool('photo-tools', 'signature-resizer')}
                  className="px-3.5 py-2 text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-200/70 rounded-xl hover:bg-violet-100 cursor-pointer"
                >
                  Open Signature Resizer
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTool('pdf-tools', 'image-to-pdf')}
                  className="px-3.5 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200/70 rounded-xl hover:bg-indigo-100 cursor-pointer"
                >
                  Create Document PDF
                </button>
              </div>
              <a
                href={form.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-sm hover:from-blue-800 hover:to-indigo-700"
              >
                Apply on Official Portal ({form.domain})
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 10. Scholarships Page ---------------- */
export const ScholarshipsPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ScholarshipType>('All');
  const types: ('All' | ScholarshipType)[] = [
    'All',
    'Government Scholarships',
    'State Scholarships',
    'Private Scholarships',
  ];

  const filtered = SCHOLARSHIPS_DATA.filter((s) => filter === 'All' || s.type === filter);

  return (
    <div className="space-y-6">
      <RegistryBanner sectionName="Scholarship" />

      <div className="flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilter(t)}
            className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
              filter === t
                ? 'bg-gradient-to-r from-blue-700 to-violet-600 text-white border-transparent shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            {t === 'All' ? 'All Scholarships' : t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((sch) => (
          <article
            key={sch.id}
            className="group bg-white border border-slate-200/90 rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-blue-950/[0.06] transition-all duration-200"
          >
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg border bg-violet-50 text-violet-700 border-violet-200/80">
                  {sch.type}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-lg tabular-nums">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Verified {sch.lastVerified}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-sm flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold font-display text-slate-900 group-hover:text-violet-800 transition-colors">
                    {sch.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">{sch.provider}</p>
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed bg-slate-50/80 border border-slate-200/70 rounded-xl p-3">
                <strong>Eligibility:</strong> {sch.eligibility}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 text-xs text-slate-600">
                <div>
                  <p className="font-bold text-slate-800 mb-1">Required Documents</p>
                  <ul className="list-disc pl-4 space-y-1">
                    {sch.requiredDocuments.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-slate-800 mb-1">Application Process</p>
                  <ol className="list-decimal pl-4 space-y-1">
                    {sch.processSteps.map((st, i) => (
                      <li key={i}>{st}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-xs font-mono font-medium text-slate-500">{sch.domain}</span>
              <a
                href={sch.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-violet-600 rounded-xl shadow-sm hover:from-blue-800 hover:to-violet-700"
              >
                Visit Official Portal
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
