import React, { useMemo, useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';

const WORD_LIMIT_PRESETS = [
  { label: 'No Limit', value: 0 },
  { label: '150 Words (UPSC GS)', value: 150 },
  { label: '250 Words (UPSC GS)', value: 250 },
  { label: '500 Words (SOP / Essay)', value: 500 },
  { label: '1000 Words (Essay)', value: 1000 },
];

export const WordCounterTool: React.FC = () => {
  const [text, setText] = useState<string>('');
  const [wordLimit, setWordLimit] = useState<number>(250);
  const [copied, setCopied] = useState<boolean>(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const charsWithSpaces = text.length;
    const charsWithoutSpaces = text.replace(/\s+/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length
      : 0;
    const readingMinutes = words > 0 ? Math.max(1, Math.ceil(words / 200)) : 0;

    return {
      words,
      charsWithSpaces,
      charsWithoutSpaces,
      sentences,
      paragraphs,
      readingMinutes,
    };
  }, [text]);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const toSentenceCase = () => {
    setText((prev) =>
      prev
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase()),
    );
  };

  const toTitleCase = () => {
    setText((prev) =>
      prev.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
    );
  };

  const cleanSpaces = () => {
    setText((prev) =>
      prev
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim(),
    );
  };

  const remaining = wordLimit > 0 ? wordLimit - stats.words : null;
  const isOverLimit = remaining !== null && remaining < 0;
  const progressPct = wordLimit > 0 ? Math.min(100, Math.round((stats.words / wordLimit) * 100)) : 0;

  return (
    <div className="space-y-5">
      {/* Stat Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="p-4 bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-2xl shadow-md shadow-violet-600/20">
          <p className="text-xs text-violet-100 font-medium">Words</p>
          <p className="text-2xl font-extrabold font-mono text-white tabular-nums mt-1">{stats.words}</p>
        </div>
        <div className="p-4 bg-slate-50/90 border border-slate-200/80 rounded-2xl">
          <p className="text-xs text-slate-500 font-medium">Characters</p>
          <p className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">{stats.charsWithSpaces}</p>
        </div>
        <div className="p-4 bg-slate-50/90 border border-slate-200/80 rounded-2xl">
          <p className="text-xs text-slate-500 font-medium">No Spaces</p>
          <p className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">{stats.charsWithoutSpaces}</p>
        </div>
        <div className="p-4 bg-slate-50/90 border border-slate-200/80 rounded-2xl">
          <p className="text-xs text-slate-500 font-medium">Sentences</p>
          <p className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">{stats.sentences}</p>
        </div>
        <div className="p-4 bg-slate-50/90 border border-slate-200/80 rounded-2xl">
          <p className="text-xs text-slate-500 font-medium">Paragraphs</p>
          <p className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">{stats.paragraphs}</p>
        </div>
        <div className="p-4 bg-blue-50/70 border border-blue-200/80 rounded-2xl">
          <p className="text-xs text-blue-700 font-medium">Read Time</p>
          <p className="text-2xl font-bold font-mono text-blue-900 tabular-nums mt-1">
            {stats.readingMinutes} min
          </p>
        </div>
      </div>

      {/* Limit Bar */}
      <div className="bg-slate-50/90 border border-slate-200/90 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-700 mr-1">Target Limit:</span>
            {WORD_LIMIT_PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setWordLimit(preset.value)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                  wordLimit === preset.value
                    ? 'bg-gradient-to-r from-blue-700 to-violet-600 text-white border-transparent shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="custom-word-limit" className="text-xs font-medium text-slate-600">
              Custom:
            </label>
            <input
              id="custom-word-limit"
              type="number"
              min={0}
              max={50000}
              value={wordLimit}
              onChange={(e) => setWordLimit(Math.max(0, Number(e.target.value) || 0))}
              className="w-20 px-2.5 py-1.5 text-xs font-mono tabular-nums bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {remaining !== null && (
              <span
                className={`inline-flex items-center px-2.5 py-1 text-xs font-mono font-semibold rounded-lg border tabular-nums ${
                  isOverLimit
                    ? 'bg-red-50 text-red-700 border-red-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                {isOverLimit ? `${Math.abs(remaining)} over limit` : `${remaining} remaining`}
              </span>
            )}
          </div>
        </div>

        {wordLimit > 0 && (
          <div className="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 rounded-full ${
                isOverLimit ? 'bg-red-600' : 'bg-gradient-to-r from-blue-600 to-violet-600'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </div>

      {/* Textarea */}
      <div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={9}
          placeholder="Paste or type your UPSC Mains practice answer, SSC descriptive essay, scholarship SOP, or application statement here..."
          aria-label="Text input for word counter"
          className={`w-full p-4 sm:p-5 text-sm leading-relaxed bg-white border rounded-2xl shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors ${
            isOverLimit ? 'border-red-300 focus:ring-red-500' : 'border-slate-200'
          }`}
        />
      </div>

      {/* Text Utilities */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={!text}
            onClick={() => setText((t) => t.toUpperCase())}
            className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 text-slate-700 rounded-xl hover:border-blue-300 hover:bg-blue-50/40 disabled:opacity-40 transition-colors cursor-pointer"
          >
            UPPERCASE
          </button>
          <button
            type="button"
            disabled={!text}
            onClick={() => setText((t) => t.toLowerCase())}
            className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 text-slate-700 rounded-xl hover:border-blue-300 hover:bg-blue-50/40 disabled:opacity-40 transition-colors cursor-pointer"
          >
            lowercase
          </button>
          <button
            type="button"
            disabled={!text}
            onClick={toTitleCase}
            className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 text-slate-700 rounded-xl hover:border-blue-300 hover:bg-blue-50/40 disabled:opacity-40 transition-colors cursor-pointer"
          >
            Title Case
          </button>
          <button
            type="button"
            disabled={!text}
            onClick={toSentenceCase}
            className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 text-slate-700 rounded-xl hover:border-blue-300 hover:bg-blue-50/40 disabled:opacity-40 transition-colors cursor-pointer"
          >
            Sentence case
          </button>
          <button
            type="button"
            disabled={!text}
            onClick={cleanSpaces}
            className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 text-slate-700 rounded-xl hover:border-blue-300 hover:bg-blue-50/40 disabled:opacity-40 transition-colors cursor-pointer"
          >
            Remove Extra Spaces
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!text}
            onClick={() => setText('')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
          <button
            type="button"
            disabled={!text}
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-700 to-indigo-600 rounded-xl shadow-sm hover:from-blue-800 hover:to-indigo-700 disabled:opacity-40 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Text'}
          </button>
        </div>
      </div>
    </div>
  );
};
