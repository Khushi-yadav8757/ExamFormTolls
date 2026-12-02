import React, { useMemo, useState } from 'react';
import { Calculator, Plus, Trash2 } from 'lucide-react';
import { CalculatorToolKey } from '../../types/routes';
import { getToolVisual } from '../ui/ToolVisuals';
import { AgeCalculatorTool } from './AgeCalculatorTool';

interface CalculatorsSuiteProps {
  activeTool: CalculatorToolKey;
  onSelectTool: (tool: CalculatorToolKey) => void;
}

const CALC_TABS: { id: CalculatorToolKey; label: string; subtitle: string }[] = [
  {
    id: 'age-calculator',
    label: 'Age Calculator',
    subtitle: 'Exact cutoff age & Central/State category age relaxation eligibility check.',
  },
  {
    id: 'percentage-calculator',
    label: 'Percentage',
    subtitle: 'Convert marks to percentage, reverse percentage to marks, and score deltas.',
  },
  {
    id: 'marks-calculator',
    label: 'Marks Calculator',
    subtitle: 'Subject-wise marksheet total, aggregate percentage, and division checker.',
  },
  {
    id: 'cgpa-calculator',
    label: 'CGPA Calculator',
    subtitle: 'CBSE, AICTE/VTU, 10-point conversions & weighted semester CGPA.',
  },
  {
    id: 'gpa-calculator',
    label: 'GPA Calculator',
    subtitle: 'Compute semester GPA on 10.0 (India) or 4.0 (International) grading scales.',
  },
  {
    id: 'average-calculator',
    label: 'Average',
    subtitle: 'Mean, median, mode, sum, min, and max across mock scores or datasets.',
  },
  {
    id: 'date-calculator',
    label: 'Date Calculator',
    subtitle: 'Count calendar days & Mon–Fri study days or add/subtract weeks & months.',
  },
  {
    id: 'simple-interest',
    label: 'Simple Interest',
    subtitle: 'Instant simple interest & maturity amount breakdown in INR.',
  },
  {
    id: 'compound-interest',
    label: 'Compound Interest',
    subtitle: 'Yearly, half-yearly, quarterly, and monthly compounding projections.',
  },
  {
    id: 'emi-calculator',
    label: 'EMI Calculator',
    subtitle: 'Plan education or personal loan monthly EMIs, total interest & payable sum.',
  },
];

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
}

function getDivision(pct: number): string {
  if (pct >= 75) return 'First Division with Distinction';
  if (pct >= 60) return 'First Division';
  if (pct >= 50) return 'Second Division';
  if (pct >= 33) return 'Third / Pass Division';
  return 'Below 33%';
}

export const CalculatorsSuite: React.FC<CalculatorsSuiteProps> = ({
  activeTool,
  onSelectTool,
}) => {
  const activeTab = CALC_TABS.find((t) => t.id === activeTool) || CALC_TABS[0];
  const activeVisual = getToolVisual(activeTab.id);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {CALC_TABS.map((tab) => {
          const vis = getToolVisual(tab.id);
          const isActive = activeTool === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTool(tab.id)}
              className={`group p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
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

      <div className="bg-white border border-slate-200/90 rounded-[24px] shadow-xl shadow-slate-900/[0.04] overflow-hidden">
        <div className="px-5 sm:px-7 py-4 sm:py-5 bg-gradient-to-r from-slate-50 via-white to-emerald-50/40 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80">
            <Calculator className="w-3.5 h-3.5" />
            Instant Precision Math
          </span>
        </div>

        <div className="p-5 sm:p-7">
          {activeTool === 'age-calculator' && <AgeCalculatorTool />}
          {activeTool === 'percentage-calculator' && <QuickPercentagePanel />}
          {activeTool === 'marks-calculator' && <MarksCalculatorPanel />}
          {activeTool === 'cgpa-calculator' && <CgpaCalculatorPanel />}
          {activeTool === 'gpa-calculator' && <GpaCalculatorPanel />}
          {activeTool === 'average-calculator' && <AverageCalculatorPanel />}
          {activeTool === 'date-calculator' && <DateCalculatorPanel />}
          {activeTool === 'simple-interest' && <SimpleInterestPanel />}
          {activeTool === 'compound-interest' && <CompoundInterestPanel />}
          {activeTool === 'emi-calculator' && <EmiCalculatorPanel />}
        </div>
      </div>
    </div>
  );
};

/* 2. Percentage Calculator */
const QuickPercentagePanel: React.FC = () => {
  const [obtained, setObtained] = useState<number>(438);
  const [total, setTotal] = useState<number>(500);
  const [pctInput, setPctInput] = useState<number>(75);
  const [maxInput, setMaxInput] = useState<number>(600);
  const [oldVal, setOldVal] = useState<number>(120);
  const [newVal, setNewVal] = useState<number>(150);

  const pct = total > 0 ? (obtained / total) * 100 : 0;
  const reverseMarks = (pctInput / 100) * maxInput;
  const pctChange = oldVal !== 0 ? ((newVal - oldVal) / Math.abs(oldVal)) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div className="p-5 bg-slate-50/90 border border-slate-200/90 rounded-2xl space-y-3.5">
        <h3 className="text-sm font-bold font-display text-slate-900">Marks to Percentage</h3>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Marks Obtained</label>
          <input
            type="number"
            value={obtained}
            onChange={(e) => setObtained(Number(e.target.value))}
            className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Maximum Marks</label>
          <input
            type="number"
            min={1}
            value={total}
            onChange={(e) => setTotal(Math.max(1, Number(e.target.value) || 1))}
            className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="p-4 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-sm">
          <p className="text-xs text-blue-100">Result</p>
          <p className="text-2xl font-extrabold font-mono tabular-nums mt-0.5">{pct.toFixed(2)}%</p>
          <p className="text-xs text-blue-100 mt-0.5">{getDivision(pct)}</p>
        </div>
      </div>

      <div className="p-5 bg-slate-50/90 border border-slate-200/90 rounded-2xl space-y-3.5">
        <h3 className="text-sm font-bold font-display text-slate-900">Percentage to Marks</h3>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Percentage (%)</label>
          <input
            type="number"
            step="any"
            value={pctInput}
            onChange={(e) => setPctInput(Number(e.target.value))}
            className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Total Maximum Marks</label>
          <input
            type="number"
            min={1}
            value={maxInput}
            onChange={(e) => setMaxInput(Math.max(1, Number(e.target.value) || 1))}
            className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200">
          <p className="text-xs text-slate-500">Marks Equivalent</p>
          <p className="text-2xl font-extrabold font-mono text-blue-700 tabular-nums mt-0.5">
            {reverseMarks.toFixed(2)} / {maxInput}
          </p>
        </div>
      </div>

      <div className="p-5 bg-slate-50/90 border border-slate-200/90 rounded-2xl space-y-3.5">
        <h3 className="text-sm font-bold font-display text-slate-900">Score Increase / Change</h3>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Previous Score / Value</label>
          <input
            type="number"
            value={oldVal}
            onChange={(e) => setOldVal(Number(e.target.value))}
            className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">New Score / Value</label>
          <input
            type="number"
            value={newVal}
            onChange={(e) => setNewVal(Number(e.target.value))}
            className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200">
          <p className="text-xs text-slate-500">Percentage Change</p>
          <p className={`text-2xl font-extrabold font-mono tabular-nums mt-0.5 ${pctChange >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
            {pctChange >= 0 ? `+${pctChange.toFixed(2)}%` : `${pctChange.toFixed(2)}%`}
          </p>
        </div>
      </div>
    </div>
  );
};

/* 3. Marks Calculator */
const MarksCalculatorPanel: React.FC = () => {
  const [rows, setRows] = useState([
    { id: '1', name: 'English', obtained: 88, max: 100 },
    { id: '2', name: 'Mathematics', obtained: 95, max: 100 },
    { id: '3', name: 'Physics / Science', obtained: 87, max: 100 },
    { id: '4', name: 'Chemistry / Social', obtained: 84, max: 100 },
    { id: '5', name: 'Computer / Hindi', obtained: 91, max: 100 },
  ]);

  const totalObtained = rows.reduce((s, r) => s + (Number.isFinite(r.obtained) ? r.obtained : 0), 0);
  const totalMax = rows.reduce((s, r) => s + Math.max(1, Number.isFinite(r.max) ? r.max : 1), 0);
  const pct = totalMax > 0 ? (totalObtained / totalMax) * 100 : 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-bold font-display text-slate-900">Subject-Wise Board &amp; Semester Marks Calculator</h3>
        <button
          type="button"
          onClick={() =>
            setRows((r) => [...r, { id: `${Date.now()}`, name: `Subject ${r.length + 1}`, obtained: 0, max: 100 }])
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl shadow-sm hover:from-amber-600 hover:to-orange-700 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Subject
        </button>
      </div>

      <div className="overflow-x-auto border border-slate-200/90 rounded-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <th className="py-3 px-4">Subject</th>
              <th className="py-3 px-3 w-32">Obtained</th>
              <th className="py-3 px-3 w-32">Max Marks</th>
              <th className="py-3 px-3 w-24 text-right">%</th>
              <th className="py-3 pr-4 w-12"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm bg-white">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-2.5 px-4">
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) =>
                      setRows((prev) => prev.map((x) => (x.id === row.id ? { ...x, name: e.target.value } : x)))
                    }
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </td>
                <td className="py-2.5 px-3">
                  <input
                    type="number"
                    min={0}
                    value={row.obtained}
                    onChange={(e) =>
                      setRows((prev) =>
                        prev.map((x) => (x.id === row.id ? { ...x, obtained: Number(e.target.value) } : x)),
                      )
                    }
                    className="w-full px-3 py-1.5 font-mono tabular-nums border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </td>
                <td className="py-2.5 px-3">
                  <input
                    type="number"
                    min={1}
                    value={row.max}
                    onChange={(e) =>
                      setRows((prev) =>
                        prev.map((x) =>
                          x.id === row.id ? { ...x, max: Math.max(1, Number(e.target.value) || 1) } : x,
                        ),
                      )
                    }
                    className="w-full px-3 py-1.5 font-mono tabular-nums border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </td>
                <td className="py-2.5 px-3 text-right font-mono font-semibold text-slate-700 tabular-nums">
                  {((row.obtained / Math.max(1, row.max)) * 100).toFixed(1)}%
                </td>
                <td className="py-2.5 pr-4 text-right">
                  <button
                    type="button"
                    disabled={rows.length <= 1}
                    onClick={() => setRows((prev) => prev.filter((x) => x.id !== row.id))}
                    aria-label="Remove subject"
                    className="p-1.5 text-slate-400 hover:text-red-600 disabled:opacity-30 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50/90 border border-slate-200/90 rounded-2xl p-5">
        <div>
          <p className="text-xs font-medium text-slate-500">Grand Total</p>
          <p className="text-2xl font-extrabold font-mono text-slate-900 tabular-nums mt-0.5">
            {totalObtained} / {totalMax}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Aggregate Percentage</p>
          <p className="text-2xl font-extrabold font-mono text-blue-700 tabular-nums mt-0.5">{pct.toFixed(2)}%</p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Division</p>
          <p className="text-sm font-bold text-slate-900 mt-1.5">{getDivision(pct)}</p>
        </div>
      </div>
    </div>
  );
};

/* 4. CGPA Calculator */
const CgpaCalculatorPanel: React.FC = () => {
  const [cgpa, setCgpa] = useState<number>(8.4);
  const [formula, setFormula] = useState<'cbse' | 'aicte' | 'ten' | 'custom'>('cbse');
  const [customMult, setCustomMult] = useState<number>(9.5);

  const [semesters, setSemesters] = useState([
    { id: '1', label: 'Semester 1', sgpa: 8.2, credits: 20 },
    { id: '2', label: 'Semester 2', sgpa: 8.6, credits: 20 },
    { id: '3', label: 'Semester 3', sgpa: 8.5, credits: 22 },
  ]);

  const convertedPct = useMemo(() => {
    const safe = Math.max(0, Math.min(10, cgpa));
    if (formula === 'cbse') return safe * 9.5;
    if (formula === 'aicte') return Math.max(0, (safe - 0.75) * 10);
    if (formula === 'ten') return safe * 10;
    return safe * customMult;
  }, [cgpa, formula, customMult]);

  const weightedCgpa = useMemo(() => {
    const totalCreds = semesters.reduce((s, r) => s + Math.max(0, r.credits), 0);
    if (totalCreds <= 0) return 0;
    const sum = semesters.reduce((s, r) => s + r.sgpa * Math.max(0, r.credits), 0);
    return sum / totalCreds;
  }, [semesters]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="p-5 sm:p-6 bg-slate-50/90 border border-slate-200/90 rounded-2xl space-y-4">
        <h3 className="text-base font-bold font-display text-slate-900">CGPA to Percentage Converter</h3>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">CGPA (0 – 10)</label>
          <input
            type="number"
            min={0}
            max={10}
            step={0.01}
            value={cgpa}
            onChange={(e) => setCgpa(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Formula</label>
          <select
            value={formula}
            onChange={(e) => setFormula(e.target.value as typeof formula)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-600"
          >
            <option value="cbse">CBSE Standard (CGPA × 9.5)</option>
            <option value="aicte">AICTE / VTU / Mumbai Univ ((CGPA − 0.75) × 10)</option>
            <option value="ten">Direct 10-Point (CGPA × 10)</option>
            <option value="custom">Custom Multiplier</option>
          </select>
        </div>
        {formula === 'custom' && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Multiplier</label>
            <input
              type="number"
              step={0.1}
              value={customMult}
              onChange={(e) => setCustomMult(Number(e.target.value) || 9.5)}
              className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl"
            />
          </div>
        )}
        <div className="p-4 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md">
          <p className="text-xs text-violet-100">Equivalent Percentage</p>
          <p className="text-3xl font-extrabold font-mono tabular-nums mt-0.5">
            {Math.min(100, convertedPct).toFixed(2)}%
          </p>
        </div>
      </div>

      <div className="p-5 sm:p-6 bg-slate-50/90 border border-slate-200/90 rounded-2xl space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold font-display text-slate-900">Calculate Cumulative CGPA</h3>
          <button
            type="button"
            onClick={() =>
              setSemesters((s) => [
                ...s,
                { id: `${Date.now()}`, label: `Semester ${s.length + 1}`, sgpa: 8.0, credits: 20 },
              ])
            }
            className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            + Add Semester
          </button>
        </div>

        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {semesters.map((sem) => (
            <div key={sem.id} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                value={sem.label}
                onChange={(e) =>
                  setSemesters((prev) => prev.map((x) => (x.id === sem.id ? { ...x, label: e.target.value } : x)))
                }
                className="col-span-5 px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
              />
              <input
                type="number"
                step={0.01}
                min={0}
                max={10}
                value={sem.sgpa}
                onChange={(e) =>
                  setSemesters((prev) =>
                    prev.map((x) => (x.id === sem.id ? { ...x, sgpa: Number(e.target.value) } : x)),
                  )
                }
                aria-label="SGPA"
                className="col-span-3 px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-xl"
              />
              <input
                type="number"
                min={1}
                value={sem.credits}
                onChange={(e) =>
                  setSemesters((prev) =>
                    prev.map((x) => (x.id === sem.id ? { ...x, credits: Number(e.target.value) } : x)),
                  )
                }
                aria-label="Credits"
                className="col-span-3 px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-xl"
              />
              <button
                type="button"
                disabled={semesters.length <= 1}
                onClick={() => setSemesters((prev) => prev.filter((x) => x.id !== sem.id))}
                className="col-span-1 text-slate-400 hover:text-red-600 disabled:opacity-30 cursor-pointer flex justify-center"
                aria-label="Remove semester"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 font-medium">Weighted Cumulative CGPA</p>
            <p className="text-3xl font-extrabold font-mono text-indigo-700 tabular-nums">
              {weightedCgpa.toFixed(2)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCgpa(Number(weightedCgpa.toFixed(2)))}
            className="px-3.5 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-xl hover:bg-indigo-100 cursor-pointer"
          >
            Convert to % →
          </button>
        </div>
      </div>
    </div>
  );
};

/* 5. GPA Calculator */
const GRADE_POINTS_10: Record<string, number> = {
  'O (10)': 10,
  'A+ (9)': 9,
  'A (8)': 8,
  'B+ (7)': 7,
  'B (6)': 6,
  'C (5)': 5,
  'P (4)': 4,
  'F (0)': 0,
};

const GRADE_POINTS_4: Record<string, number> = {
  'A / A+ (4.0)': 4.0,
  'A- (3.7)': 3.7,
  'B+ (3.3)': 3.3,
  'B (3.0)': 3.0,
  'B- (2.7)': 2.7,
  'C+ (2.3)': 2.3,
  'C (2.0)': 2.0,
  'D (1.0)': 1.0,
  'F (0.0)': 0.0,
};

const GpaCalculatorPanel: React.FC = () => {
  const [scale, setScale] = useState<'10' | '4'>('10');
  const [courses, setCourses] = useState([
    { id: '1', name: 'Core Subject 1', credits: 4, grade10: 'A+ (9)', grade4: 'A / A+ (4.0)' },
    { id: '2', name: 'Core Subject 2', credits: 4, grade10: 'A (8)', grade4: 'B+ (3.3)' },
    { id: '3', name: 'Lab / Practical', credits: 2, grade10: 'O (10)', grade4: 'A / A+ (4.0)' },
  ]);

  const gpa = useMemo(() => {
    const totalCredits = courses.reduce((s, c) => s + Math.max(0, c.credits), 0);
    if (totalCredits <= 0) return 0;
    const totalPoints = courses.reduce((s, c) => {
      const pts = scale === '10' ? GRADE_POINTS_10[c.grade10] ?? 0 : GRADE_POINTS_4[c.grade4] ?? 0;
      return s + pts * Math.max(0, c.credits);
    }, 0);
    return totalPoints / totalCredits;
  }, [courses, scale]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-700">Grading Scale:</span>
          <button
            type="button"
            onClick={() => setScale('10')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl border cursor-pointer ${
              scale === '10' ? 'bg-blue-700 text-white border-blue-700 shadow-xs' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            10.0 Scale (India)
          </button>
          <button
            type="button"
            onClick={() => setScale('4')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl border cursor-pointer ${
              scale === '4' ? 'bg-blue-700 text-white border-blue-700 shadow-xs' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            4.0 Scale (US/Intl)
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            setCourses((c) => [
              ...c,
              {
                id: `${Date.now()}`,
                name: `Course ${c.length + 1}`,
                credits: 3,
                grade10: 'A (8)',
                grade4: 'B+ (3.3)',
              },
            ])
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Course
        </button>
      </div>

      <div className="space-y-2.5">
        {courses.map((c) => (
          <div key={c.id} className="grid grid-cols-12 gap-2.5 items-center">
            <input
              type="text"
              value={c.name}
              onChange={(e) =>
                setCourses((prev) => prev.map((x) => (x.id === c.id ? { ...x, name: e.target.value } : x)))
              }
              className="col-span-5 px-3.5 py-2 text-sm border border-slate-200 rounded-xl"
            />
            <input
              type="number"
              min={1}
              max={20}
              value={c.credits}
              onChange={(e) =>
                setCourses((prev) =>
                  prev.map((x) => (x.id === c.id ? { ...x, credits: Number(e.target.value) } : x)),
                )
              }
              aria-label="Course credits"
              className="col-span-3 px-3.5 py-2 text-sm font-mono border border-slate-200 rounded-xl"
            />
            <select
              value={scale === '10' ? c.grade10 : c.grade4}
              onChange={(e) =>
                setCourses((prev) =>
                  prev.map((x) =>
                    x.id === c.id
                      ? scale === '10'
                        ? { ...x, grade10: e.target.value }
                        : { ...x, grade4: e.target.value }
                      : x,
                  ),
                )
              }
              aria-label="Course grade"
              className="col-span-3 px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl"
            >
              {Object.keys(scale === '10' ? GRADE_POINTS_10 : GRADE_POINTS_4).map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={courses.length <= 1}
              onClick={() => setCourses((prev) => prev.filter((x) => x.id !== c.id))}
              aria-label="Remove course"
              className="col-span-1 p-2 text-slate-400 hover:text-red-600 disabled:opacity-30 cursor-pointer flex justify-center"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white rounded-2xl p-5 flex items-center justify-between shadow-md">
        <div>
          <p className="text-xs text-blue-200 font-medium">Semester GPA ({scale}.0 Scale)</p>
          <p className="text-3xl font-extrabold font-mono tabular-nums mt-0.5">{gpa.toFixed(2)}</p>
        </div>
        <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-mono tabular-nums">
          Total Credits: {courses.reduce((s, c) => s + Math.max(0, c.credits), 0)}
        </span>
      </div>
    </div>
  );
};

/* 6. Average Calculator */
const AverageCalculatorPanel: React.FC = () => {
  const [raw, setRaw] = useState<string>('78, 84, 91, 84, 72, 88');

  const stats = useMemo(() => {
    const nums = raw
      .split(/[\s,;]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n));
    if (nums.length === 0) return null;
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / nums.length;
    const sorted = [...nums].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median =
      sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];

    const counts = new Map<number, number>();
    nums.forEach((n) => counts.set(n, (counts.get(n) || 0) + 1));
    const maxFreq = Math.max(...counts.values());
    const modes =
      maxFreq > 1
        ? Array.from(counts.entries())
            .filter(([, f]) => f === maxFreq)
            .map(([n]) => n)
            .join(', ')
        : 'None';

    return {
      count: nums.length,
      sum,
      mean,
      median,
      mode: modes,
      min: sorted[0],
      max: sorted[sorted.length - 1],
    };
  }, [raw]);

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="avg-input" className="block text-xs font-semibold text-slate-700 mb-1.5">
          Enter Numbers or Mock Test Scores (separated by commas, spaces, or new lines)
        </label>
        <textarea
          id="avg-input"
          rows={3}
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          className="w-full p-4 text-sm font-mono bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      {stats ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { label: 'Mean (Average)', val: stats.mean.toFixed(2), highlight: true },
            { label: 'Median', val: stats.median.toFixed(2), highlight: false },
            { label: 'Mode', val: stats.mode, highlight: false },
            { label: 'Sum', val: stats.sum.toFixed(2), highlight: false },
            { label: 'Count', val: String(stats.count), highlight: false },
            { label: 'Min', val: String(stats.min), highlight: false },
            { label: 'Max', val: String(stats.max), highlight: false },
          ].map((item) => (
            <div
              key={item.label}
              className={`p-3.5 rounded-2xl border ${
                item.highlight
                  ? 'bg-gradient-to-br from-cyan-500 to-teal-600 text-white border-transparent shadow-md'
                  : 'bg-slate-50/90 border-slate-200/80 text-slate-900'
              }`}
            >
              <p className={`text-xs ${item.highlight ? 'text-cyan-100' : 'text-slate-500'}`}>{item.label}</p>
              <p className="text-lg font-extrabold font-mono tabular-nums mt-1">{item.val}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">Enter at least one valid number above.</p>
      )}
    </div>
  );
};

/* 7. Date Calculator */
const DateCalculatorPanel: React.FC = () => {
  const [startDate, setStartDate] = useState<string>('2026-12-02');
  const [endDate, setEndDate] = useState<string>('2027-05-24');

  const [baseDate, setBaseDate] = useState<string>('2026-12-02');
  const [offsetValue, setOffsetValue] = useState<number>(90);
  const [offsetUnit, setOffsetUnit] = useState<'days' | 'weeks' | 'months'>('days');
  const [offsetDir, setOffsetDir] = useState<'add' | 'sub'>('add');

  const diffResult = useMemo(() => {
    const s = new Date(`${startDate}T00:00:00`);
    const e = new Date(`${endDate}T00:00:00`);
    if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return null;
    const reversed = s > e;
    const from = reversed ? e : s;
    const to = reversed ? s : e;

    const totalDays = Math.round((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24));
    let weekdays = 0;
    const cur = new Date(from);
    while (cur < to) {
      const day = cur.getDay();
      if (day !== 0 && day !== 6) weekdays++;
      cur.setDate(cur.getDate() + 1);
    }

    return {
      totalDays,
      weeks: Math.floor(totalDays / 7),
      remDays: totalDays % 7,
      weekdays,
      reversed,
    };
  }, [startDate, endDate]);

  const offsetResult = useMemo(() => {
    const d = new Date(`${baseDate}T00:00:00`);
    if (Number.isNaN(d.getTime())) return '';
    const sign = offsetDir === 'add' ? 1 : -1;
    if (offsetUnit === 'days') d.setDate(d.getDate() + sign * offsetValue);
    else if (offsetUnit === 'weeks') d.setDate(d.getDate() + sign * offsetValue * 7);
    else d.setMonth(d.getMonth() + sign * offsetValue);
    return d.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }, [baseDate, offsetValue, offsetUnit, offsetDir]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="p-5 sm:p-6 bg-slate-50/90 border border-slate-200/90 rounded-2xl space-y-4">
        <h3 className="text-base font-bold font-display text-slate-900">Days &amp; Working Days Between Dates</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Target / Exam Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl"
            />
          </div>
        </div>
        {diffResult && (
          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
            <p className="text-2xl font-extrabold font-mono text-indigo-700 tabular-nums">
              {diffResult.totalDays} Days
            </p>
            <p className="text-xs text-slate-600 font-mono tabular-nums">
              {diffResult.weeks} weeks {diffResult.remDays} days · {diffResult.weekdays} Mon–Fri study/working days
            </p>
          </div>
        )}
      </div>

      <div className="p-5 sm:p-6 bg-slate-50/90 border border-slate-200/90 rounded-2xl space-y-4">
        <h3 className="text-base font-bold font-display text-slate-900">Add or Subtract Days from a Date</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Base Date</label>
            <input
              type="date"
              value={baseDate}
              onChange={(e) => setBaseDate(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Operation</label>
            <select
              value={offsetDir}
              onChange={(e) => setOffsetDir(e.target.value as 'add' | 'sub')}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl"
            >
              <option value="add">Add (+)</option>
              <option value="sub">Subtract (−)</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            min={0}
            value={offsetValue}
            onChange={(e) => setOffsetValue(Math.max(0, Number(e.target.value) || 0))}
            className="px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-xl"
          />
          <select
            value={offsetUnit}
            onChange={(e) => setOffsetUnit(e.target.value as typeof offsetUnit)}
            className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl"
          >
            <option value="days">Days</option>
            <option value="weeks">Weeks</option>
            <option value="months">Months</option>
          </select>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200">
          <p className="text-xs text-slate-500">Resulting Date</p>
          <p className="text-lg font-bold text-indigo-700 mt-0.5">{offsetResult}</p>
        </div>
      </div>
    </div>
  );
};

/* 8. Simple Interest */
const SimpleInterestPanel: React.FC = () => {
  const [principal, setPrincipal] = useState<number>(100000);
  const [rate, setRate] = useState<number>(7.5);
  const [years, setYears] = useState<number>(3);

  const interest = (principal * rate * years) / 100;
  const total = principal + interest;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50/90 border border-slate-200/90 rounded-2xl p-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Principal Amount (₹)</label>
          <input
            type="number"
            min={0}
            value={principal}
            onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value) || 0))}
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Annual Interest Rate (%)</label>
          <input
            type="number"
            min={0}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Math.max(0, Number(e.target.value) || 0))}
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Time Period (Years)</label>
          <input
            type="number"
            min={0}
            step={0.5}
            value={years}
            onChange={(e) => setYears(Math.max(0, Number(e.target.value) || 0))}
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl"
          />
        </div>
      </div>

      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <p className="text-xs text-slate-500">Principal</p>
          <p className="text-xl font-bold font-mono text-slate-900 tabular-nums mt-1">{formatInr(principal)}</p>
        </div>
        <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80">
          <p className="text-xs text-blue-700 font-medium">Simple Interest</p>
          <p className="text-xl font-bold font-mono text-blue-800 tabular-nums mt-1">{formatInr(interest)}</p>
        </div>
        <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-600 to-green-600 text-white shadow-md">
          <p className="text-xs text-emerald-100">Total Amount</p>
          <p className="text-xl font-extrabold font-mono tabular-nums mt-1">{formatInr(total)}</p>
        </div>
      </div>
    </div>
  );
};

/* 9. Compound Interest */
const CompoundInterestPanel: React.FC = () => {
  const [principal, setPrincipal] = useState<number>(100000);
  const [rate, setRate] = useState<number>(8);
  const [years, setYears] = useState<number>(5);
  const [freq, setFreq] = useState<number>(1);

  const amount = principal * Math.pow(1 + rate / (100 * freq), freq * years);
  const interest = amount - principal;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50/90 border border-slate-200/90 rounded-2xl p-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Principal Amount (₹)</label>
          <input
            type="number"
            min={0}
            value={principal}
            onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value) || 0))}
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Rate (% p.a.)</label>
            <input
              type="number"
              min={0}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Years</label>
            <input
              type="number"
              min={0}
              step={0.5}
              value={years}
              onChange={(e) => setYears(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Compounding Frequency</label>
          <select
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl"
          >
            <option value={1}>Yearly (1×)</option>
            <option value={2}>Half-Yearly (2×)</option>
            <option value={4}>Quarterly (4×)</option>
            <option value={12}>Monthly (12×)</option>
          </select>
        </div>
      </div>

      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <p className="text-xs text-slate-500">Principal</p>
          <p className="text-xl font-bold font-mono text-slate-900 tabular-nums mt-1">{formatInr(principal)}</p>
        </div>
        <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200/80">
          <p className="text-xs text-teal-700 font-medium">Compound Interest</p>
          <p className="text-xl font-bold font-mono text-teal-800 tabular-nums mt-1">{formatInr(interest)}</p>
        </div>
        <div className="p-4 rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-white shadow-md">
          <p className="text-xs text-teal-100">Maturity Amount</p>
          <p className="text-xl font-extrabold font-mono tabular-nums mt-1">{formatInr(amount)}</p>
        </div>
      </div>
    </div>
  );
};

/* 10. EMI Calculator */
const EmiCalculatorPanel: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState<number>(500000);
  const [annualRate, setAnnualRate] = useState<number>(9.5);
  const [tenureMonths, setTenureMonths] = useState<number>(60);

  const emiData = useMemo(() => {
    const P = Math.max(0, loanAmount);
    const n = Math.max(1, tenureMonths);
    const r = Math.max(0, annualRate) / 12 / 100;
    if (r === 0) {
      const emi = P / n;
      return { emi, totalPayable: P, totalInterest: 0 };
    }
    const factor = Math.pow(1 + r, n);
    const emi = (P * r * factor) / (factor - 1);
    const totalPayable = emi * n;
    return {
      emi,
      totalPayable,
      totalInterest: totalPayable - P,
    };
  }, [loanAmount, annualRate, tenureMonths]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50/90 border border-slate-200/90 rounded-2xl p-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Education / Loan Amount (₹)</label>
          <input
            type="number"
            min={1000}
            step={10000}
            value={loanAmount}
            onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value) || 0))}
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Interest Rate (% p.a.)</label>
          <input
            type="number"
            min={0}
            max={40}
            step={0.1}
            value={annualRate}
            onChange={(e) => setAnnualRate(Math.max(0, Number(e.target.value) || 0))}
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Tenure (Months) · {(tenureMonths / 12).toFixed(1)} Years
          </label>
          <input
            type="number"
            min={1}
            max={360}
            value={tenureMonths}
            onChange={(e) => setTenureMonths(Math.max(1, Number(e.target.value) || 1))}
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-200 rounded-xl"
          />
        </div>
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5 shadow-sm">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white shadow-md">
          <p className="text-xs text-blue-200">Monthly EMI</p>
          <p className="text-3xl font-extrabold font-mono tabular-nums mt-1">
            {formatInr(emiData.emi)}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <p className="text-xs text-slate-500">Principal</p>
            <p className="text-base font-bold font-mono text-slate-900 tabular-nums mt-0.5">
              {formatInr(loanAmount)}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80">
            <p className="text-xs text-amber-800">Total Interest</p>
            <p className="text-base font-bold font-mono text-amber-900 tabular-nums mt-0.5">
              {formatInr(emiData.totalInterest)}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80">
            <p className="text-xs text-blue-800">Total Payment</p>
            <p className="text-base font-bold font-mono text-blue-900 tabular-nums mt-0.5">
              {formatInr(emiData.totalPayable)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
