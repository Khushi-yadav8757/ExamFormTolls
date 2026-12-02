import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCheck,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { StudentToolKey } from '../../types/routes';
import { getToolVisual } from '../ui/ToolVisuals';
import { WordCounterTool } from './WordCounterTool';
import {
  ResumeData,
  generateResumePdf,
  generateSimpleTextPdf,
} from '../../utils/resumePdf';

interface StudentToolsSuiteProps {
  activeTool: StudentToolKey;
  onSelectTool: (tool: StudentToolKey) => void;
}

const STUDENT_TABS: { id: StudentToolKey; label: string; subtitle: string }[] = [
  {
    id: 'resume-builder',
    label: 'Resume Builder',
    subtitle: 'Create clean, ATS-friendly fresher resumes with live A4 preview and PDF export.',
  },
  {
    id: 'resume-templates',
    label: 'Resume Templates',
    subtitle: 'Switch between Navy Academic, Royal Blue, and Compact Charcoal layouts.',
  },
  {
    id: 'cover-letter',
    label: 'Cover Letter',
    subtitle: 'Generate customizable application letters & SOPs offline with PDF download.',
  },
  {
    id: 'word-counter',
    label: 'Word Counter',
    subtitle: 'Track UPSC/SSC answer word limits, reading time, and instant text formatting.',
  },
  {
    id: 'character-counter',
    label: 'Character Counter',
    subtitle: 'Verify portal field character limits and exact UTF-8 byte lengths.',
  },
  {
    id: 'typing-speed-test',
    label: 'Typing Speed Test',
    subtitle: 'Practice exam-style typing with Net WPM, accuracy %, and live error highlight.',
  },
  {
    id: 'study-timetable',
    label: 'Study Timetable',
    subtitle: 'Build a daily study routine saved locally in your browser with CSV export.',
  },
  {
    id: 'exam-planner',
    label: 'Exam Planner',
    subtitle: 'Track exam countdown days and topic revision progress offline.',
  },
];

const INITIAL_RESUME: ResumeData = {
  template: 'classic-navy',
  fullName: 'Ananya Verma',
  headline: 'B.Tech Computer Science Graduate · Competitive Exam & Software Applicant',
  email: 'ananya.verma@example.com',
  phone: '+91 98XXXXXXXX',
  city: 'Lucknow, Uttar Pradesh',
  link: 'linkedin.com/in/ananya-verma',
  objective:
    'Motivated graduate seeking an entry-level analytical or technical role where strong quantitative reasoning, documentation accuracy, and problem-solving skills contribute to organizational goals.',
  education: [
    {
      id: 'edu-1',
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'State Institute of Engineering & Technology',
      year: '2022 – 2026',
      score: '8.4 CGPA',
    },
    {
      id: 'edu-2',
      degree: 'Senior Secondary (Class XII, CBSE)',
      institution: 'Kendriya Vidyalaya',
      year: '2022',
      score: '91.4%',
    },
  ],
  skills: 'MS Excel, Python, SQL, Quantitative Aptitude, Technical Writing, English & Hindi Typing (40+ WPM)',
  projects: [
    {
      id: 'proj-1',
      title: 'Student Marksheet & CGPA Analyzer',
      details:
        'Built a browser-based academic calculator and PDF report generator to verify semester grade averages and board percentages.',
    },
  ],
  achievements:
    'Qualified University Merit Scholarship (2023)\nCompleted NCC B-Certificate Training\nSecured 95th percentile in All-India Quantitative Mock Series',
};

export const StudentToolsSuite: React.FC<StudentToolsSuiteProps> = ({
  activeTool,
  onSelectTool,
}) => {
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME);
  const activeTab = STUDENT_TABS.find((t) => t.id === activeTool) || STUDENT_TABS[0];
  const activeVisual = getToolVisual(activeTab.id);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        {STUDENT_TABS.map((tab) => {
          const vis = getToolVisual(tab.id);
          const isActive = activeTool === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTool(tab.id)}
              className={`group p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                isActive
                  ? 'bg-gradient-to-b from-violet-50 to-white border-violet-500 ring-2 ring-violet-500/15 shadow-md shadow-violet-900/10'
                  : 'bg-white border-slate-200/90 hover:border-violet-300 hover:-translate-y-0.5 hover:shadow-md'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${vis.gradientClass} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}
              >
                {vis.icon}
              </div>
              <span
                className={`text-xs font-bold leading-snug ${
                  isActive ? 'text-violet-900' : 'text-slate-800 group-hover:text-violet-800'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200/90 rounded-[24px] shadow-xl shadow-slate-900/[0.04] overflow-hidden">
        <div className="px-5 sm:px-7 py-4 sm:py-5 bg-gradient-to-r from-slate-50 via-white to-violet-50/40 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold rounded-lg bg-violet-50 text-violet-700 border border-violet-200/80">
            <Sparkles className="w-3.5 h-3.5" />
            Offline Career &amp; Study Suite
          </span>
        </div>

        <div className="p-5 sm:p-7">
          {activeTool === 'resume-builder' && (
            <ResumeBuilderPanel resume={resumeData} setResume={setResumeData} />
          )}
          {activeTool === 'resume-templates' && (
            <ResumeTemplatesPanel
              selected={resumeData.template}
              onChoose={(tpl) => {
                setResumeData((prev) => ({ ...prev, template: tpl }));
                onSelectTool('resume-builder');
              }}
            />
          )}
          {activeTool === 'cover-letter' && <CoverLetterPanel />}
          {activeTool === 'word-counter' && <WordCounterTool />}
          {activeTool === 'character-counter' && <CharacterCounterPanel />}
          {activeTool === 'typing-speed-test' && <TypingSpeedTestPanel />}
          {activeTool === 'study-timetable' && <StudyTimetablePanel />}
          {activeTool === 'exam-planner' && <ExamPlannerPanel />}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 1. Resume Builder ---------------- */
const ResumeBuilderPanel: React.FC<{
  resume: ResumeData;
  setResume: React.Dispatch<React.SetStateAction<ResumeData>>;
}> = ({ resume, setResume }) => {
  const [downloading, setDownloading] = useState(false);

  const exportPdf = async () => {
    setDownloading(true);
    try {
      const blob = await generateResumePdf(resume);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${(resume.fullName || 'resume').toLowerCase().replace(/\s+/g, '-')}-resume.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  const accentText =
    resume.template === 'classic-navy'
      ? 'text-blue-950'
      : resume.template === 'modern-minimal'
        ? 'text-blue-700'
        : 'text-slate-900';

  const accentBorder =
    resume.template === 'classic-navy'
      ? 'border-blue-950'
      : resume.template === 'modern-minimal'
        ? 'border-blue-700'
        : 'border-slate-900';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Editor */}
      <div className="lg:col-span-6 space-y-4 bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Resume Details</h3>
            <p className="text-xs text-slate-500">
              Never add Aadhaar, PAN, or sensitive ID numbers to public resumes.
            </p>
          </div>
          <select
            aria-label="Resume template"
            value={resume.template}
            onChange={(e) =>
              setResume((r) => ({ ...r, template: e.target.value as ResumeData['template'] }))
            }
            className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-xl"
          >
            <option value="classic-navy">Classic Navy</option>
            <option value="modern-minimal">Modern Royal Blue</option>
            <option value="fresher-compact">Fresher Compact</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Full Name"
            value={resume.fullName}
            onChange={(e) => setResume((r) => ({ ...r, fullName: e.target.value }))}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="text"
            placeholder="Headline / Target Role"
            value={resume.headline}
            onChange={(e) => setResume((r) => ({ ...r, headline: e.target.value }))}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="email"
            placeholder="Email"
            value={resume.email}
            onChange={(e) => setResume((r) => ({ ...r, email: e.target.value }))}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="text"
            placeholder="Phone"
            value={resume.phone}
            onChange={(e) => setResume((r) => ({ ...r, phone: e.target.value }))}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="text"
            placeholder="City, State"
            value={resume.city}
            onChange={(e) => setResume((r) => ({ ...r, city: e.target.value }))}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="text"
            placeholder="LinkedIn / Portfolio URL"
            value={resume.link}
            onChange={(e) => setResume((r) => ({ ...r, link: e.target.value }))}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Career Objective</label>
          <textarea
            rows={2}
            value={resume.objective}
            onChange={(e) => setResume((r) => ({ ...r, objective: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* Education */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">Education</span>
            <button
              type="button"
              onClick={() =>
                setResume((r) => ({
                  ...r,
                  education: [
                    ...r.education,
                    { id: `${Date.now()}`, degree: '', institution: '', year: '', score: '' },
                  ],
                }))
              }
              className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              + Add Qualification
            </button>
          </div>
          {resume.education.map((edu) => (
            <div key={edu.id} className="p-3 bg-white border border-slate-200/90 rounded-xl space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Degree / Class"
                  value={edu.degree}
                  onChange={(e) =>
                    setResume((r) => ({
                      ...r,
                      education: r.education.map((x) =>
                        x.id === edu.id ? { ...x, degree: e.target.value } : x,
                      ),
                    }))
                  }
                  className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="School / University"
                  value={edu.institution}
                  onChange={(e) =>
                    setResume((r) => ({
                      ...r,
                      education: r.education.map((x) =>
                        x.id === edu.id ? { ...x, institution: e.target.value } : x,
                      ),
                    }))
                  }
                  className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Year"
                  value={edu.year}
                  onChange={(e) =>
                    setResume((r) => ({
                      ...r,
                      education: r.education.map((x) =>
                        x.id === edu.id ? { ...x, year: e.target.value } : x,
                      ),
                    }))
                  }
                  className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                />
                <div className="flex gap-1">
                  <input
                    type="text"
                    placeholder="Score / CGPA"
                    value={edu.score}
                    onChange={(e) =>
                      setResume((r) => ({
                        ...r,
                        education: r.education.map((x) =>
                          x.id === edu.id ? { ...x, score: e.target.value } : x,
                        ),
                      }))
                    }
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setResume((r) => ({
                        ...r,
                        education: r.education.filter((x) => x.id !== edu.id),
                      }))
                    }
                    className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                    aria-label="Remove education"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Key Skills</label>
          <input
            type="text"
            value={resume.skills}
            onChange={(e) => setResume((r) => ({ ...r, skills: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
          />
        </div>

        {/* Projects */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">Projects / Internships</span>
            <button
              type="button"
              onClick={() =>
                setResume((r) => ({
                  ...r,
                  projects: [...r.projects, { id: `${Date.now()}`, title: '', details: '' }],
                }))
              }
              className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              + Add Project
            </button>
          </div>
          {resume.projects.map((proj) => (
            <div key={proj.id} className="p-3 bg-white border border-slate-200/90 rounded-xl space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Project / Internship Title"
                  value={proj.title}
                  onChange={(e) =>
                    setResume((r) => ({
                      ...r,
                      projects: r.projects.map((x) =>
                        x.id === proj.id ? { ...x, title: e.target.value } : x,
                      ),
                    }))
                  }
                  className="w-full px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-lg"
                />
                <button
                  type="button"
                  onClick={() =>
                    setResume((r) => ({
                      ...r,
                      projects: r.projects.filter((x) => x.id !== proj.id),
                    }))
                  }
                  className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                  aria-label="Remove project"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <textarea
                rows={2}
                placeholder="Brief impact or tools used..."
                value={proj.details}
                onChange={(e) =>
                  setResume((r) => ({
                    ...r,
                    projects: r.projects.map((x) =>
                      x.id === proj.id ? { ...x, details: e.target.value } : x,
                    ),
                  }))
                }
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Certifications &amp; Achievements (one per line)
          </label>
          <textarea
            rows={3}
            value={resume.achievements}
            onChange={(e) => setResume((r) => ({ ...r, achievements: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
          />
        </div>
      </div>

      {/* Live Preview & PDF Download */}
      <div className="lg:col-span-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-bold text-slate-700">Live A4 Resume Preview</span>
          <button
            type="button"
            disabled={downloading}
            onClick={exportPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-violet-600 rounded-xl shadow-md shadow-blue-700/20 hover:from-blue-800 hover:to-violet-700 disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            {downloading ? 'Building PDF...' : 'Download Resume PDF'}
          </button>
        </div>

        <div className="border border-slate-200/90 rounded-2xl p-6 sm:p-7 bg-white shadow-lg shadow-slate-900/[0.04] space-y-4 text-slate-800">
          <div className={`pb-3 border-b-2 ${accentBorder}`}>
            <h4 className={`text-2xl font-extrabold font-display ${accentText}`}>
              {resume.fullName || 'Your Full Name'}
            </h4>
            {resume.headline && <p className="text-xs font-semibold text-slate-700 mt-0.5">{resume.headline}</p>}
            <p className="text-xs text-slate-500 mt-1.5">
              {[resume.email, resume.phone, resume.city, resume.link].filter(Boolean).join(' · ')}
            </p>
          </div>

          {resume.objective && (
            <div>
              <h5 className={`text-xs font-bold uppercase tracking-wider ${accentText}`}>Career Objective</h5>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">{resume.objective}</p>
            </div>
          )}

          {resume.education.length > 0 && (
            <div>
              <h5 className={`text-xs font-bold uppercase tracking-wider ${accentText}`}>Education</h5>
              <div className="mt-1.5 space-y-1.5">
                {resume.education.map((e) => (
                  <div key={e.id} className="flex items-baseline justify-between gap-2 text-xs">
                    <div>
                      <span className="font-semibold text-slate-900">{e.degree}</span>
                      {e.institution && <span className="text-slate-600"> — {e.institution}</span>}
                    </div>
                    <span className="font-mono text-slate-500 shrink-0 tabular-nums">
                      {[e.year, e.score].filter(Boolean).join(' · ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {resume.skills && (
            <div>
              <h5 className={`text-xs font-bold uppercase tracking-wider ${accentText}`}>Key Skills</h5>
              <p className="text-xs text-slate-700 mt-1">{resume.skills}</p>
            </div>
          )}

          {resume.projects.length > 0 && (
            <div>
              <h5 className={`text-xs font-bold uppercase tracking-wider ${accentText}`}>Projects &amp; Internships</h5>
              <div className="mt-1 space-y-2">
                {resume.projects.map((p) => (
                  <div key={p.id} className="text-xs">
                    <p className="font-semibold text-slate-900">{p.title}</p>
                    <p className="text-slate-600 leading-relaxed">{p.details}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {resume.achievements && (
            <div>
              <h5 className={`text-xs font-bold uppercase tracking-wider ${accentText}`}>
                Certifications &amp; Achievements
              </h5>
              <ul className="list-disc pl-4 mt-1 space-y-0.5 text-xs text-slate-700">
                {resume.achievements
                  .split('\n')
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 2. Resume Templates ---------------- */
const ResumeTemplatesPanel: React.FC<{
  selected: ResumeData['template'];
  onChoose: (tpl: ResumeData['template']) => void;
}> = ({ selected, onChoose }) => {
  const templates: {
    id: ResumeData['template'];
    name: string;
    audience: string;
    desc: string;
    accentClass: string;
  }[] = [
    {
      id: 'classic-navy',
      name: 'Classic Navy Academic',
      audience: 'PSU Interviews · Research Fellowships · Campus Placements',
      desc: 'Deep navy section headings, crisp horizontal dividers, and formal hierarchy built for ATS parsing.',
      accentClass: 'border-blue-950 text-blue-950',
    },
    {
      id: 'modern-minimal',
      name: 'Modern Royal Blue',
      audience: 'Software Freshers · Analysts · Private Internships',
      desc: 'Royal blue highlights with clean spacing for projects, technical skills, and academic scores.',
      accentClass: 'border-blue-700 text-blue-700',
    },
    {
      id: 'fresher-compact',
      name: 'Fresher Compact Charcoal',
      audience: 'Apprenticeships · Teaching · Clerical & Admin Applications',
      desc: 'Neutral monochrome formatting designed for clear black-and-white laser printing.',
      accentClass: 'border-slate-900 text-slate-900',
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-bold font-display text-slate-900">ATS-Friendly Resume Templates</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Select a layout to apply it directly inside the Resume Builder and export as PDF.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {templates.map((tpl) => (
          <div
            key={tpl.id}
            className={`p-5 rounded-[20px] border flex flex-col justify-between gap-4 transition-all hover:-translate-y-1 hover:shadow-lg ${
              selected === tpl.id
                ? 'border-blue-500 bg-gradient-to-b from-blue-50/70 to-white ring-2 ring-blue-500/15 shadow-md'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div className="space-y-3">
              <div className={`p-4 bg-slate-50 border-t-4 rounded-xl ${tpl.accentClass} space-y-2`}>
                <div className="h-3 w-28 bg-current rounded opacity-80" />
                <div className="h-2 w-40 bg-slate-300 rounded" />
                <div className="pt-2 space-y-1.5">
                  <div className="h-2 w-full bg-slate-200 rounded" />
                  <div className="h-2 w-5/6 bg-slate-200 rounded" />
                  <div className="h-2 w-4/6 bg-slate-200 rounded" />
                </div>
              </div>
              <h4 className="text-base font-bold font-display text-slate-900">{tpl.name}</h4>
              <p className="text-xs font-semibold text-blue-700">{tpl.audience}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{tpl.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => onChoose(tpl.id)}
              className="w-full py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl hover:from-blue-800 hover:to-indigo-700 cursor-pointer"
            >
              {selected === tpl.id ? 'Active — Edit in Builder' : 'Use This Template'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 3. Cover Letter Generator (No Paid AI APIs) ---------------- */
type LetterPreset = 'govt-apprentice' | 'software-fresher' | 'teaching' | 'scholarship';

const CoverLetterPanel: React.FC = () => {
  const [preset, setPreset] = useState<LetterPreset>('govt-apprentice');
  const [applicantName, setApplicantName] = useState('Rohan Kulkarni');
  const [roleTitle, setRoleTitle] = useState('Graduate Apprentice Trainee');
  const [organization, setOrganization] = useState('Public Sector Engineering Unit');
  const [qualification, setQualification] = useState('B.Tech in Mechanical Engineering (8.2 CGPA)');
  const [keySkills, setKeySkills] = useState('CAD fundamentals, data reporting, MS Excel, and documentation accuracy');
  const [customBody, setCustomBody] = useState('');
  const [copied, setCopied] = useState(false);

  const generatedLetter = useMemo(() => {
    const today = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    if (preset === 'scholarship') {
      return `Date: ${today}\n\nTo,\nThe Scholarship Selection Committee,\n${organization}\n\nSubject: Statement of Purpose for ${roleTitle}\n\nRespected Sir/Madam,\n\nI am ${applicantName}, currently pursuing ${qualification}. I am writing to submit my application for the ${roleTitle}.\n\nThroughout my academic journey, I have maintained consistent performance while developing practical strengths in ${keySkills}. Receiving this scholarship will significantly ease my tuition and study material expenses and enable me to dedicate full focus to my coursework and upcoming competitive milestones.\n\nI have enclosed all required academic transcripts and verification documents for your kind consideration.\n\nYours sincerely,\n${applicantName}`;
    }

    if (preset === 'teaching') {
      return `Date: ${today}\n\nTo,\nThe Principal / Recruitment Committee,\n${organization}\n\nSubject: Application for the post of ${roleTitle}\n\nRespected Sir/Madam,\n\nWith reference to your vacancy notice for ${roleTitle}, I wish to offer my candidature. I have completed ${qualification} and possess strong subject clarity along with ${keySkills}.\n\nI am committed to structured lesson planning, concept clarity for students, and disciplined classroom mentoring. I would welcome the opportunity to appear for a demonstration class and interview.\n\nThank you for your time and consideration.\n\nYours sincerely,\n${applicantName}`;
    }

    if (preset === 'software-fresher') {
      return `Date: ${today}\n\nTo,\nThe Hiring Manager,\n${organization}\n\nSubject: Application for ${roleTitle}\n\nDear Hiring Team,\n\nI am writing to express my keen interest in the ${roleTitle} position at ${organization}. As a recent ${qualification} graduate, I bring hands-on academic project experience and proficiency in ${keySkills}.\n\nI enjoy writing clean, maintainable code, collaborating in structured team workflows, and learning new technical stacks quickly. My resume is attached for your review, and I would appreciate the opportunity to discuss how I can contribute to your engineering team.\n\nSincerely,\n${applicantName}`;
    }

    return `Date: ${today}\n\nTo,\nThe Human Resources / Recruitment Officer,\n${organization}\n\nSubject: Application for ${roleTitle}\n\nRespected Sir/Madam,\n\nI am writing to apply for the ${roleTitle} opportunity at ${organization}. I have successfully completed ${qualification} and built practical proficiency in ${keySkills}.\n\nI am eager to learn institutional workflows, maintain high accuracy in assigned documentation and operational tasks, and uphold the discipline expected of trainees at ${organization}.\n\nThank you for considering my application.\n\nYours faithfully,\n${applicantName}`;
  }, [preset, applicantName, roleTitle, organization, qualification, keySkills]);

  const activeText = customBody || generatedLetter;

  const downloadPdf = async () => {
    const blob = await generateSimpleTextPdf(`${roleTitle} - Cover Letter`, activeText);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cover-letter-${applicantName.toLowerCase().replace(/\s+/g, '-') || 'draft'}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyText = async () => {
    await navigator.clipboard.writeText(activeText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 space-y-3.5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Editable Template</label>
          <select
            value={preset}
            onChange={(e) => {
              setPreset(e.target.value as LetterPreset);
              setCustomBody('');
            }}
            className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
          >
            <option value="govt-apprentice">PSU / Govt Apprenticeship</option>
            <option value="software-fresher">Software / IT Fresher</option>
            <option value="teaching">Teaching / Faculty Position</option>
            <option value="scholarship">Scholarship Statement / SOP</option>
          </select>
        </div>

        <input
          type="text"
          placeholder="Your Full Name"
          value={applicantName}
          onChange={(e) => {
            setApplicantName(e.target.value);
            setCustomBody('');
          }}
          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
        />
        <input
          type="text"
          placeholder="Target Role / Scholarship Name"
          value={roleTitle}
          onChange={(e) => {
            setRoleTitle(e.target.value);
            setCustomBody('');
          }}
          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
        />
        <input
          type="text"
          placeholder="Organization / Committee"
          value={organization}
          onChange={(e) => {
            setOrganization(e.target.value);
            setCustomBody('');
          }}
          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
        />
        <input
          type="text"
          placeholder="Highest Qualification"
          value={qualification}
          onChange={(e) => {
            setQualification(e.target.value);
            setCustomBody('');
          }}
          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
        />
        <textarea
          rows={2}
          placeholder="Key Skills / Strengths"
          value={keySkills}
          onChange={(e) => {
            setKeySkills(e.target.value);
            setCustomBody('');
          }}
          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
        />
        <p className="text-xs text-slate-500 leading-relaxed">
          Offline structured template generator — zero external AI APIs or data sharing.
        </p>
      </div>

      <div className="lg:col-span-7 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-700">Editable Cover Letter Output</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyText}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={downloadPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-md hover:from-blue-800 hover:to-indigo-700 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </button>
          </div>
        </div>
        <textarea
          rows={15}
          value={activeText}
          onChange={(e) => setCustomBody(e.target.value)}
          className="w-full p-4 sm:p-5 text-sm leading-relaxed bg-white border border-slate-200 rounded-2xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>
    </div>
  );
};

/* ---------------- 5. Character Counter ---------------- */
const CharacterCounterPanel: React.FC = () => {
  const [text, setText] = useState('');
  const [maxChars, setMaxChars] = useState<number>(500);

  const charsWithSpaces = text.length;
  const charsWithoutSpaces = text.replace(/\s+/g, '').length;
  const lines = text ? text.split('\n').length : 0;
  const utf8Bytes = new TextEncoder().encode(text).length;
  const remaining = maxChars > 0 ? maxChars - charsWithSpaces : null;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 bg-gradient-to-br from-teal-500 to-emerald-600 text-white rounded-2xl shadow-md">
          <p className="text-xs text-teal-100 font-medium">Characters (with spaces)</p>
          <p className="text-2xl font-extrabold font-mono tabular-nums mt-1">{charsWithSpaces}</p>
        </div>
        <div className="p-4 bg-slate-50/90 border border-slate-200/80 rounded-2xl">
          <p className="text-xs text-slate-500 font-medium">Without Spaces</p>
          <p className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">{charsWithoutSpaces}</p>
        </div>
        <div className="p-4 bg-slate-50/90 border border-slate-200/80 rounded-2xl">
          <p className="text-xs text-slate-500 font-medium">Lines</p>
          <p className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">{lines}</p>
        </div>
        <div className="p-4 bg-slate-50/90 border border-slate-200/80 rounded-2xl">
          <p className="text-xs text-slate-500 font-medium">UTF-8 Bytes</p>
          <p className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">{utf8Bytes}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50/90 border border-slate-200/90 rounded-2xl p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-700 mr-1">Field Limit:</span>
          {[100, 250, 500, 1000, 2000, 0].map((lim) => (
            <button
              key={lim}
              type="button"
              onClick={() => setMaxChars(lim)}
              className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border cursor-pointer ${
                maxChars === lim
                  ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
              }`}
            >
              {lim === 0 ? 'None' : lim}
            </button>
          ))}
        </div>
        {remaining !== null && (
          <span
            className={`px-2.5 py-1 rounded-lg border text-xs font-mono font-semibold tabular-nums ${
              remaining < 0 ? 'bg-red-50 text-red-700 border-red-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}
          >
            {remaining < 0 ? `${Math.abs(remaining)} chars over limit` : `${remaining} chars remaining`}
          </span>
        )}
      </div>

      <textarea
        rows={7}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste form description, address line, or scholarship short answer to check exact character length..."
        className="w-full p-4 sm:p-5 text-sm border border-slate-200 rounded-2xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
    </div>
  );
};

/* ---------------- 6. Typing Speed Test ---------------- */
const TYPING_PASSAGES = [
  'The Staff Selection Commission conducts competitive examinations every year for recruitment to various ministerial and technical posts across central government departments. Candidates appearing for the skill test must maintain steady speed and high accuracy without relying on backspace corrections.',
  'A well-organized study timetable balances new syllabus coverage with regular revision and full-length mock tests. Reviewing errors immediately after each practice paper helps applicants improve time management and avoid negative marking in objective examinations.',
  'Digital verification systems allow universities and state boards to issue tamper-evident marksheets directly to students. Always keep scanned copies of your educational certificates, category documents, and passport photographs formatted to the exact portal guidelines before the final submission week.',
];

const TypingSpeedTestPanel: React.FC = () => {
  const [passageIdx, setPassageIdx] = useState<number>(0);
  const [durationSec, setDurationSec] = useState<number>(60);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [started, setStarted] = useState<boolean>(false);
  const [finished, setFinished] = useState<boolean>(false);
  const [typed, setTyped] = useState<string>('');

  const targetText = TYPING_PASSAGES[passageIdx];

  useEffect(() => {
    if (!started || finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, finished, timeLeft]);

  const resetTest = (nextDuration = durationSec, nextPassage = passageIdx) => {
    setDurationSec(nextDuration);
    setPassageIdx(nextPassage);
    setTimeLeft(nextDuration);
    setStarted(false);
    setFinished(false);
    setTyped('');
  };

  const handleTyping = (val: string) => {
    if (finished) return;
    if (!started && val.length > 0) setStarted(true);
    setTyped(val);
    if (val.length >= targetText.length) {
      setFinished(true);
    }
  };

  const elapsedSec = Math.max(1, durationSec - timeLeft);
  let correctChars = 0;
  let errorChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === targetText[i]) correctChars++;
    else errorChars++;
  }
  const grossWpm = Math.round((typed.length / 5) / (elapsedSec / 60));
  const netWpm = Math.max(0, Math.round(((typed.length - errorChars) / 5) / (elapsedSec / 60)));
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50/90 border border-slate-200/90 rounded-2xl p-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700">Duration:</span>
          {[60, 120, 300].map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => resetTest(sec, passageIdx)}
              className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-xl border cursor-pointer ${
                durationSec === sec
                  ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white border-transparent shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {sec / 60} min
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => resetTest(durationSec, (passageIdx + 1) % TYPING_PASSAGES.length)}
            className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
          >
            Switch Passage
          </button>
          <button
            type="button"
            onClick={() => resetTest(durationSec, passageIdx)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl shadow-md">
          <p className="text-xs text-blue-200">Time Remaining</p>
          <p className="text-2xl font-extrabold font-mono tabular-nums mt-1">{timeLeft}s</p>
        </div>
        <div className="p-4 bg-slate-50/90 border border-slate-200/80 rounded-2xl">
          <p className="text-xs text-slate-500">Net WPM</p>
          <p className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">{started ? netWpm : 0}</p>
        </div>
        <div className="p-4 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl">
          <p className="text-xs text-emerald-800">Accuracy</p>
          <p className="text-2xl font-bold font-mono text-emerald-700 tabular-nums mt-1">{accuracy}%</p>
        </div>
        <div className="p-4 bg-red-50/70 border border-red-200/80 rounded-2xl">
          <p className="text-xs text-red-700">Errors (Gross {started ? grossWpm : 0})</p>
          <p className="text-2xl font-bold font-mono text-red-700 tabular-nums mt-1">{errorChars}</p>
        </div>
      </div>

      <div className="p-5 bg-slate-50 border border-slate-200/90 rounded-2xl font-mono text-sm leading-relaxed select-none">
        {targetText.split('').map((char, idx) => {
          let cls = 'text-slate-500';
          if (idx < typed.length) {
            cls = typed[idx] === char ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-100';
          } else if (idx === typed.length) {
            cls = 'text-blue-900 bg-blue-200/70 underline';
          }
          return (
            <span key={idx} className={cls}>
              {char}
            </span>
          );
        })}
      </div>

      <textarea
        rows={4}
        value={typed}
        disabled={finished}
        onChange={(e) => handleTyping(e.target.value)}
        placeholder="Click here and begin typing the passage above — the timer starts on your first keystroke..."
        className="w-full p-4 font-mono text-sm bg-white border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-100"
      />

      {finished && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-sm text-emerald-950 flex flex-wrap items-center justify-between gap-3">
          <span>
            Test complete: <strong>{netWpm} Net WPM</strong> with <strong>{accuracy}% accuracy</strong> ({correctChars} correct chars, {errorChars} errors).
          </span>
          <button
            type="button"
            onClick={() => resetTest(durationSec, passageIdx)}
            className="px-4 py-2 text-xs font-semibold bg-emerald-700 text-white rounded-xl hover:bg-emerald-800 cursor-pointer"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 7. Study Timetable Maker ---------------- */
interface StudySlot {
  id: string;
  day: string;
  time: string;
  subject: string;
  focus: string;
}

const TIMETABLE_KEY = 'examformtools_study_timetable_v1';

const DEFAULT_SLOTS: StudySlot[] = [
  { id: 's1', day: 'Mon – Fri', time: '06:30 – 08:00', subject: 'Current Affairs & Newspaper', focus: 'Notes + Editorial' },
  { id: 's2', day: 'Mon – Fri', time: '09:00 – 11:30', subject: 'Quantitative Aptitude / Core GS', focus: 'Concept + 40 PYQs' },
  { id: 's3', day: 'Mon – Fri', time: '16:00 – 18:00', subject: 'Reasoning / English Comprehension', focus: 'Timed Sectional Set' },
  { id: 's4', day: 'Saturday', time: '10:00 – 12:00', subject: 'Full-Length Mock Test', focus: 'Exam Hall Simulation' },
];

const StudyTimetablePanel: React.FC = () => {
  const [slots, setSlots] = useState<StudySlot[]>(() => {
    try {
      const saved = localStorage.getItem(TIMETABLE_KEY);
      return saved ? (JSON.parse(saved) as StudySlot[]) : DEFAULT_SLOTS;
    } catch {
      return DEFAULT_SLOTS;
    }
  });
  const [day, setDay] = useState('Mon – Fri');
  const [time, setTime] = useState('19:30 – 21:00');
  const [subject, setSubject] = useState('');
  const [focus, setFocus] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(TIMETABLE_KEY, JSON.stringify(slots));
    } catch {
      // Ignore storage quota errors
    }
  }, [slots]);

  const addSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    setSlots((prev) => [
      ...prev,
      { id: `${Date.now()}`, day, time, subject: subject.trim(), focus: focus.trim() || 'Self Study' },
    ]);
    setSubject('');
    setFocus('');
  };

  const downloadCsv = () => {
    const header = 'Day,Time Slot,Subject,Focus\n';
    const body = slots
      .map((s) => `"${s.day}","${s.time}","${s.subject.replace(/"/g, '""')}","${s.focus.replace(/"/g, '""')}"`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'study-timetable.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <form onSubmit={addSlot} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 bg-slate-50/90 border border-slate-200/90 rounded-2xl p-4">
        <select
          value={day}
          onChange={(e) => setDay(e.target.value)}
          className="sm:col-span-2 px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-xl"
        >
          <option>Mon – Fri</option>
          <option>Daily</option>
          <option>Monday</option>
          <option>Tuesday</option>
          <option>Wednesday</option>
          <option>Thursday</option>
          <option>Friday</option>
          <option>Saturday</option>
          <option>Sunday</option>
        </select>
        <input
          type="text"
          placeholder="Time (e.g. 07:00 – 09:00)"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="sm:col-span-3 px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-xl"
        />
        <input
          type="text"
          placeholder="Subject (e.g. Indian Polity)"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
          className="sm:col-span-4 px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
        />
        <input
          type="text"
          placeholder="Focus / Goal"
          value={focus}
          onChange={(e) => setFocus(e.target.value)}
          className="sm:col-span-2 px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
        />
        <button
          type="submit"
          className="sm:col-span-1 inline-flex items-center justify-center px-3 py-2 text-xs font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl hover:from-amber-600 hover:to-orange-700 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </form>

      <div className="overflow-x-auto border border-slate-200/90 rounded-2xl">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <th className="py-3 px-4">Day</th>
              <th className="py-3 px-4">Time Slot</th>
              <th className="py-3 px-4">Subject</th>
              <th className="py-3 px-4">Study Goal</th>
              <th className="py-3 px-4 text-right">Remove</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {slots.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50/70">
                <td className="py-3 px-4 font-semibold text-slate-900 whitespace-nowrap">{s.day}</td>
                <td className="py-3 px-4 font-mono text-xs text-blue-700 whitespace-nowrap tabular-nums">{s.time}</td>
                <td className="py-3 px-4 text-slate-800 font-medium">{s.subject}</td>
                <td className="py-3 px-4 text-slate-600 text-xs">{s.focus}</td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => setSlots((prev) => prev.filter((x) => x.id !== s.id))}
                    aria-label="Delete study slot"
                    className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-slate-500">Saved automatically in your browser (localStorage).</span>
        <button
          type="button"
          onClick={downloadCsv}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Export Timetable CSV
        </button>
      </div>
    </div>
  );
};

/* ---------------- 8. Exam Preparation Planner ---------------- */
interface SyllabusTopic {
  id: string;
  subject: string;
  topic: string;
  status: 'Not Started' | 'In Progress' | 'Revised';
}

const PLANNER_KEY = 'examformtools_exam_planner_v1';

const DEFAULT_TOPICS: SyllabusTopic[] = [
  { id: 't1', subject: 'General Awareness', topic: 'Constitutional Articles & Amendments', status: 'Revised' },
  { id: 't2', subject: 'Quantitative Aptitude', topic: 'Percentage, Ratio & Data Interpretation', status: 'In Progress' },
  { id: 't3', subject: 'English', topic: 'Reading Comprehension & Cloze Test', status: 'Not Started' },
];

const ExamPlannerPanel: React.FC = () => {
  const [targetExam, setTargetExam] = useState('SSC CGL / UPSC Prelims');
  const [examDate, setExamDate] = useState('2027-05-24');
  const [topics, setTopics] = useState<SyllabusTopic[]>(() => {
    try {
      const saved = localStorage.getItem(PLANNER_KEY);
      return saved ? (JSON.parse(saved) as SyllabusTopic[]) : DEFAULT_TOPICS;
    } catch {
      return DEFAULT_TOPICS;
    }
  });
  const [newSubject, setNewSubject] = useState('');
  const [newTopic, setNewTopic] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(PLANNER_KEY, JSON.stringify(topics));
    } catch {
      // Ignore storage error
    }
  }, [topics]);

  const daysLeft = useMemo(() => {
    const target = new Date(`${examDate}T00:00:00`);
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    if (Number.isNaN(target.getTime())) return 0;
    return Math.max(0, Math.round((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
  }, [examDate]);

  const revisedCount = topics.filter((t) => t.status === 'Revised').length;
  const completionPct = topics.length > 0 ? Math.round((revisedCount / topics.length) * 100) : 0;

  const addTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic.trim()) return;
    setTopics((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        subject: newSubject.trim() || 'General',
        topic: newTopic.trim(),
        status: 'Not Started',
      },
    ]);
    setNewSubject('');
    setNewTopic('');
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50/90 border border-slate-200/90 rounded-2xl p-4 sm:p-5">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Target Exam</label>
          <input
            type="text"
            value={targetExam}
            onChange={(e) => setTargetExam(e.target.value)}
            className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Exam Date</label>
          <input
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl"
          />
        </div>
        <div className="flex items-center justify-between bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-xl px-4 py-2.5 shadow-sm">
          <div>
            <p className="text-xs text-emerald-100">Countdown</p>
            <p className="text-xl font-extrabold font-mono tabular-nums">{daysLeft} Days</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-emerald-100">Revised</p>
            <p className="text-xl font-extrabold font-mono tabular-nums">{completionPct}%</p>
          </div>
        </div>
      </div>

      <form onSubmit={addTopic} className="flex flex-wrap gap-2.5">
        <input
          type="text"
          placeholder="Subject (e.g. Economy)"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
          className="flex-1 min-w-[160px] px-3.5 py-2 text-sm border border-slate-200 rounded-xl"
        />
        <input
          type="text"
          placeholder="Chapter / Syllabus Topic"
          value={newTopic}
          onChange={(e) => setNewTopic(e.target.value)}
          required
          className="flex-[2] min-w-[220px] px-3.5 py-2 text-sm border border-slate-200 rounded-xl"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl hover:from-emerald-700 hover:to-teal-700 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Topic
        </button>
      </form>

      <div className="divide-y divide-slate-200/80 border border-slate-200/90 rounded-2xl bg-white overflow-hidden">
        {topics.map((t) => (
          <div key={t.id} className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/50 transition-colors">
            <div className="flex items-center gap-3 min-w-0">
              <FileCheck
                className={`w-4 h-4 shrink-0 ${
                  t.status === 'Revised' ? 'text-emerald-600' : t.status === 'In Progress' ? 'text-blue-600' : 'text-slate-400'
                }`}
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">{t.topic}</p>
                <p className="text-xs text-slate-500">{t.subject}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select
                aria-label="Topic status"
                value={t.status}
                onChange={(e) =>
                  setTopics((prev) =>
                    prev.map((x) =>
                      x.id === t.id ? { ...x, status: e.target.value as SyllabusTopic['status'] } : x,
                    ),
                  )
                }
                className="px-3 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Revised">Revised</option>
              </select>
              <button
                type="button"
                onClick={() => setTopics((prev) => prev.filter((x) => x.id !== t.id))}
                aria-label="Delete topic"
                className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
