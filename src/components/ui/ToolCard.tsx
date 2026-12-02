import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getToolVisual } from './ToolVisuals';

interface ToolCardProps {
  id: string;
  name: string;
  category: string;
  description: string;
  onClick: () => void;
  isActive?: boolean;
  actionLabel?: string;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  id,
  name,
  category,
  description,
  onClick,
  isActive = false,
  actionLabel = 'Open Tool',
}) => {
  const visual = getToolVisual(id);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group text-left p-5 sm:p-6 rounded-[20px] border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 hover:-translate-y-1 ${
        isActive
          ? 'bg-gradient-to-b from-blue-50/90 to-white border-blue-500 ring-2 ring-blue-500/15 shadow-lg shadow-blue-900/10'
          : 'bg-white border-slate-200/90 shadow-sm hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/[0.06]'
      }`}
    >
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${visual.gradientClass} shadow-md flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
          >
            {visual.icon}
          </div>
          <span
            className={`inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-lg border ${visual.badgeClass} whitespace-nowrap shrink-0`}
          >
            {category}
          </span>
        </div>

        <div>
          <h3 className="text-lg font-bold font-display text-slate-900 group-hover:text-blue-800 transition-colors">
            {name}
          </h3>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 group-hover:text-blue-800">
          {isActive ? 'Currently Active' : actionLabel}
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
        <span className="text-[11px] font-medium text-slate-400">Browser-local</span>
      </div>
    </button>
  );
};
