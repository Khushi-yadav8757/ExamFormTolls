import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, AlertCircle } from 'lucide-react';

type RelaxationCategory = 'general' | 'obc' | 'sc-st' | 'pwbd-gen' | 'pwbd-obc' | 'pwbd-scst';

const RELAXATION_YEARS: Record<RelaxationCategory, { label: string; extraYears: number }> = {
  general: { label: 'General / EWS (+0 Years)', extraYears: 0 },
  obc: { label: 'OBC-NCL (+3 Years)', extraYears: 3 },
  'sc-st': { label: 'SC / ST (+5 Years)', extraYears: 5 },
  'pwbd-gen': { label: 'PwBD General (+10 Years)', extraYears: 10 },
  'pwbd-obc': { label: 'PwBD OBC (+13 Years)', extraYears: 13 },
  'pwbd-scst': { label: 'PwBD SC/ST (+15 Years)', extraYears: 15 },
};

const CUTOFF_PRESETS = [
  { label: 'Today', getValue: () => new Date().toISOString().slice(0, 10) },
  { label: '01 Jan 2026', getValue: () => '2026-01-01' },
  { label: '01 Jul 2026', getValue: () => '2026-07-01' },
  { label: '01 Aug 2026', getValue: () => '2026-08-01' },
  { label: '01 Jan 2027', getValue: () => '2027-01-01' },
];

function parseIsoDateLocal(iso: string): Date | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

function addYearsSafe(date: Date, years: number): Date {
  const target = new Date(date.getFullYear() + years, date.getMonth(), date.getDate());
  // Handle Feb 29 -> Feb 28 on non-leap year
  if (target.getMonth() !== date.getMonth()) {
    return new Date(date.getFullYear() + years, date.getMonth() + 1, 0);
  }
  return target;
}

export const AgeCalculatorTool: React.FC = () => {
  const [dob, setDob] = useState<string>('2002-05-15');
  const [cutoffDate, setCutoffDate] = useState<string>(() => new Date().toISOString().slice(0, 10));

  const [checkEligibility, setCheckEligibility] = useState<boolean>(true);
  const [minAge, setMinAge] = useState<number>(18);
  const [maxAge, setMaxAge] = useState<number>(27);
  const [category, setCategory] = useState<RelaxationCategory>('general');

  const calculation = useMemo(() => {
    const birth = parseIsoDateLocal(dob);
    const target = parseIsoDateLocal(cutoffDate);
    if (!birth || !target) {
      return { error: 'Enter valid Date of Birth and Cutoff Date.' } as const;
    }
    if (birth > target) {
      return { error: 'Date of Birth cannot be after the Cutoff Date.' } as const;
    }

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      const prevMonthDays = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const utcBirth = Date.UTC(birth.getFullYear(), birth.getMonth(), birth.getDate());
    const utcTarget = Date.UTC(target.getFullYear(), target.getMonth(), target.getDate());
    const totalDays = Math.floor((utcTarget - utcBirth) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const remainingDaysInWeek = totalDays % 7;
    const totalMonths = years * 12 + months;

    // Next birthday from cutoff date
    let nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday.getMonth() !== birth.getMonth()) {
      nextBday = new Date(target.getFullYear(), birth.getMonth() + 1, 0);
    }
    if (nextBday <= target) {
      nextBday = addYearsSafe(birth, target.getFullYear() - birth.getFullYear() + 1);
    }
    const utcNext = Date.UTC(nextBday.getFullYear(), nextBday.getMonth(), nextBday.getDate());
    const daysToNextBday = Math.floor((utcNext - utcTarget) / (1000 * 60 * 60 * 24));

    // Eligibility check
    const relaxation = RELAXATION_YEARS[category].extraYears;
    const effectiveMaxAge = maxAge + relaxation;
    const minEligibleDate = addYearsSafe(birth, minAge);
    const maxEligibleDate = addYearsSafe(birth, effectiveMaxAge);

    let status: 'eligible' | 'underage' | 'overage' = 'eligible';
    let statusMessage = `Eligible under ${minAge}–${effectiveMaxAge} years limit (as on ${cutoffDate}).`;

    if (target < minEligibleDate) {
      status = 'underage';
      statusMessage = `Underage: Minimum required age is ${minAge} years on ${cutoffDate}.`;
    } else if (target > maxEligibleDate && (years > effectiveMaxAge || months > 0 || days > 0)) {
      status = 'overage';
      statusMessage = `Overage: Exceeds ${effectiveMaxAge} years maximum limit (including +${relaxation} yrs relaxation).`;
    }

    return {
      error: null,
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      remainingDaysInWeek,
      totalDays,
      daysToNextBday,
      effectiveMaxAge,
      relaxation,
      status,
      statusMessage,
    } as const;
  }, [dob, cutoffDate, minAge, maxAge, category]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Inputs */}
      <div className="lg:col-span-5 space-y-5 bg-slate-50/80 border border-slate-200/90 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-md shadow-emerald-500/20 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold font-display text-slate-900">Date &amp; Cutoff Parameters</h3>
            <p className="text-xs text-slate-500">Verify age against official exam dates</p>
          </div>
        </div>

        <div>
          <label htmlFor="age-dob" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Date of Birth
          </label>
          <input
            id="age-dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
          />
        </div>

        <div>
          <label htmlFor="age-cutoff" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Age as on Exam Cutoff Date
          </label>
          <input
            id="age-cutoff"
            type="date"
            value={cutoffDate}
            onChange={(e) => setCutoffDate(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
          />
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {CUTOFF_PRESETS.map((preset) => {
              const active = cutoffDate === preset.getValue();
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setCutoffDate(preset.getValue())}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-emerald-700'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200/80 space-y-3.5">
          <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={checkEligibility}
              onChange={(e) => setCheckEligibility(e.target.checked)}
              className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
            />
            Check Government Exam Age Limit &amp; Category Relaxation
          </label>

          {checkEligibility && (
            <div className="space-y-3 pt-1">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="age-min" className="block text-xs font-medium text-slate-700 mb-1">
                    Min Age (Years)
                  </label>
                  <input
                    id="age-min"
                    type="number"
                    min={14}
                    max={60}
                    value={minAge}
                    onChange={(e) => setMinAge(Math.max(14, Number(e.target.value) || 14))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label htmlFor="age-max" className="block text-xs font-medium text-slate-700 mb-1">
                    UR Max Age (Years)
                  </label>
                  <input
                    id="age-max"
                    type="number"
                    min={18}
                    max={65}
                    value={maxAge}
                    onChange={(e) => setMaxAge(Math.max(18, Number(e.target.value) || 18))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="age-category" className="block text-xs font-medium text-slate-700 mb-1">
                  Category Relaxation (Central Govt Norms)
                </label>
                <select
                  id="age-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as RelaxationCategory)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {Object.entries(RELAXATION_YEARS).map(([key, info]) => (
                    <option key={key} value={key}>
                      {info.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-6">
        {calculation.error ? (
          <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-800">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{calculation.error}</span>
          </div>
        ) : (
          <>
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white flex items-start justify-between gap-4 shadow-md shadow-blue-950/15">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 text-[11px] font-semibold rounded-md bg-white/10 border border-white/15 text-blue-100">
                  Exact Age as on {cutoffDate}
                </span>
                <p className="text-2xl sm:text-3xl font-extrabold font-display text-white mt-2.5 tabular-nums tracking-tight">
                  {calculation.years} Years, {calculation.months} Months, {calculation.days} Days
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white flex items-center justify-center shrink-0 shadow-md">
                <Calendar className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-xl">
                <p className="text-xs font-medium text-slate-500">Total Months</p>
                <p className="text-lg font-bold font-mono text-slate-900 mt-1 tabular-nums">
                  {calculation.totalMonths.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-xl">
                <p className="text-xs font-medium text-slate-500">Total Weeks</p>
                <p className="text-lg font-bold font-mono text-slate-900 mt-1 tabular-nums">
                  {calculation.totalWeeks.toLocaleString('en-IN')}w {calculation.remainingDaysInWeek}d
                </p>
              </div>
              <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-xl">
                <p className="text-xs font-medium text-slate-500">Total Days</p>
                <p className="text-lg font-bold font-mono text-slate-900 mt-1 tabular-nums">
                  {calculation.totalDays.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="p-4 bg-blue-50/60 border border-blue-200/80 rounded-xl">
                <p className="text-xs font-medium text-blue-700">Next Birthday</p>
                <p className="text-lg font-bold font-mono text-blue-900 mt-1 tabular-nums">
                  {calculation.daysToNextBday} days
                </p>
              </div>
            </div>

            {checkEligibility && (
              <div
                className={`p-4 sm:p-5 rounded-2xl border flex items-start gap-3.5 ${
                  calculation.status === 'eligible'
                    ? 'bg-gradient-to-br from-emerald-50 to-teal-50/60 border-emerald-200 text-emerald-950'
                    : 'bg-gradient-to-br from-amber-50 to-orange-50/60 border-amber-200 text-amber-950'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    calculation.status === 'eligible'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-500 text-white'
                  }`}
                >
                  {calculation.status === 'eligible' ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <AlertCircle className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-bold">
                    {calculation.status === 'eligible'
                      ? 'Age Limit Status: Eligible'
                      : calculation.status === 'underage'
                        ? 'Age Limit Status: Below Minimum Age'
                        : 'Age Limit Status: Above Maximum Limit'}
                  </p>
                  <p className="text-xs mt-1 leading-relaxed opacity-95">{calculation.statusMessage}</p>
                  <p className="text-xs mt-2 text-slate-600 leading-relaxed">
                    Always confirm exact date-of-birth range (e.g., &ldquo;born not earlier than&rdquo; clauses) in the official exam notification.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
