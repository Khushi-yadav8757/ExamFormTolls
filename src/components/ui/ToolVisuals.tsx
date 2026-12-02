import React from 'react';
import {
  Award,
  BarChart2,
  Calendar,
  CalendarCheck,
  CalendarDays,
  Clock,
  CreditCard,
  Crop,
  Eye,
  FileImage,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Grid,
  Hash,
  Image as ImageIcon,
  Keyboard,
  Landmark,
  Layers,
  LayoutTemplate,
  Mail,
  Minimize2,
  PenTool,
  Percent,
  Scissors,
  Sigma,
  Type,
} from 'lucide-react';

export interface ToolVisualSpec {
  icon: React.ReactNode;
  gradientClass: string;
  badgeClass: string;
}

const TOOL_VISUALS: Record<string, ToolVisualSpec> = {
  // Photo Tools
  'photo-resizer': {
    icon: <ImageIcon className="w-5 h-5 text-white" />,
    gradientClass: 'from-blue-600 to-indigo-600 shadow-blue-600/25',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
  },
  'signature-resizer': {
    icon: <PenTool className="w-5 h-5 text-white" />,
    gradientClass: 'from-violet-600 to-indigo-600 shadow-violet-600/25',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200/80',
  },
  'image-compressor': {
    icon: <Minimize2 className="w-5 h-5 text-white" />,
    gradientClass: 'from-sky-500 to-blue-600 shadow-sky-500/25',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200/80',
  },
  'image-cropper': {
    icon: <Crop className="w-5 h-5 text-white" />,
    gradientClass: 'from-indigo-500 to-purple-600 shadow-indigo-500/25',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  },
  'jpg-to-png': {
    icon: <FileImage className="w-5 h-5 text-white" />,
    gradientClass: 'from-cyan-500 to-blue-600 shadow-cyan-500/25',
    badgeClass: 'bg-cyan-50 text-cyan-700 border-cyan-200/80',
  },
  'png-to-jpg': {
    icon: <FileSpreadsheet className="w-5 h-5 text-white" />,
    gradientClass: 'from-teal-500 to-emerald-600 shadow-teal-500/25',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200/80',
  },
  'image-to-pdf-photo': {
    icon: <FileText className="w-5 h-5 text-white" />,
    gradientClass: 'from-rose-500 to-pink-600 shadow-rose-500/25',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/80',
  },
  'image-to-pdf': {
    icon: <FileText className="w-5 h-5 text-white" />,
    gradientClass: 'from-rose-500 to-pink-600 shadow-rose-500/25',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/80',
  },
  'passport-photo-maker': {
    icon: <Grid className="w-5 h-5 text-white" />,
    gradientClass: 'from-amber-500 to-orange-600 shadow-amber-500/25',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/80',
  },

  // PDF Tools
  'pdf-compressor': {
    icon: <Minimize2 className="w-5 h-5 text-white" />,
    gradientClass: 'from-indigo-600 to-violet-600 shadow-indigo-600/25',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  },
  'pdf-merger': {
    icon: <Layers className="w-5 h-5 text-white" />,
    gradientClass: 'from-blue-600 to-cyan-600 shadow-blue-600/25',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
  },
  'pdf-splitter': {
    icon: <Scissors className="w-5 h-5 text-white" />,
    gradientClass: 'from-fuchsia-600 to-purple-600 shadow-fuchsia-600/25',
    badgeClass: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/80',
  },
  'pdf-page-preview': {
    icon: <Eye className="w-5 h-5 text-white" />,
    gradientClass: 'from-sky-600 to-indigo-600 shadow-sky-600/25',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200/80',
  },
  'pdf-to-image': {
    icon: <FileImage className="w-5 h-5 text-white" />,
    gradientClass: 'from-violet-600 to-purple-700 shadow-violet-600/25',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200/80',
  },

  // Calculators
  'age-calculator': {
    icon: <Calendar className="w-5 h-5 text-white" />,
    gradientClass: 'from-emerald-500 to-teal-600 shadow-emerald-500/25',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  },
  'percentage-calculator': {
    icon: <Percent className="w-5 h-5 text-white" />,
    gradientClass: 'from-blue-600 to-violet-600 shadow-blue-600/25',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
  },
  'marks-calculator': {
    icon: <Award className="w-5 h-5 text-white" />,
    gradientClass: 'from-amber-500 to-orange-600 shadow-amber-500/25',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/80',
  },
  'cgpa-calculator': {
    icon: <GraduationCap className="w-5 h-5 text-white" />,
    gradientClass: 'from-violet-600 to-indigo-600 shadow-violet-600/25',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200/80',
  },
  'gpa-calculator': {
    icon: <BarChart2 className="w-5 h-5 text-white" />,
    gradientClass: 'from-sky-500 to-indigo-600 shadow-sky-500/25',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200/80',
  },
  'average-calculator': {
    icon: <Sigma className="w-5 h-5 text-white" />,
    gradientClass: 'from-cyan-500 to-teal-600 shadow-cyan-500/25',
    badgeClass: 'bg-cyan-50 text-cyan-700 border-cyan-200/80',
  },
  'date-calculator': {
    icon: <CalendarDays className="w-5 h-5 text-white" />,
    gradientClass: 'from-indigo-500 to-blue-700 shadow-indigo-500/25',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  },
  'simple-interest': {
    icon: <Landmark className="w-5 h-5 text-white" />,
    gradientClass: 'from-emerald-600 to-green-600 shadow-emerald-600/25',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  },
  'compound-interest': {
    icon: <Landmark className="w-5 h-5 text-white" />,
    gradientClass: 'from-teal-600 to-cyan-600 shadow-teal-600/25',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200/80',
  },
  'emi-calculator': {
    icon: <CreditCard className="w-5 h-5 text-white" />,
    gradientClass: 'from-blue-700 to-indigo-800 shadow-blue-700/25',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
  },

  // Student Tools
  'resume-builder': {
    icon: <FileText className="w-5 h-5 text-white" />,
    gradientClass: 'from-blue-700 to-violet-600 shadow-blue-700/25',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
  },
  'resume-templates': {
    icon: <LayoutTemplate className="w-5 h-5 text-white" />,
    gradientClass: 'from-indigo-600 to-purple-600 shadow-indigo-600/25',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  },
  'cover-letter': {
    icon: <Mail className="w-5 h-5 text-white" />,
    gradientClass: 'from-sky-500 to-blue-600 shadow-sky-500/25',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200/80',
  },
  'word-counter': {
    icon: <Type className="w-5 h-5 text-white" />,
    gradientClass: 'from-violet-600 to-fuchsia-600 shadow-violet-600/25',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200/80',
  },
  'character-counter': {
    icon: <Hash className="w-5 h-5 text-white" />,
    gradientClass: 'from-teal-500 to-emerald-600 shadow-teal-500/25',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200/80',
  },
  'typing-speed-test': {
    icon: <Keyboard className="w-5 h-5 text-white" />,
    gradientClass: 'from-rose-500 to-orange-500 shadow-rose-500/25',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/80',
  },
  'study-timetable': {
    icon: <Clock className="w-5 h-5 text-white" />,
    gradientClass: 'from-amber-500 to-orange-600 shadow-amber-500/25',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/80',
  },
  'exam-planner': {
    icon: <CalendarCheck className="w-5 h-5 text-white" />,
    gradientClass: 'from-emerald-500 to-teal-600 shadow-emerald-500/25',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  },
};

export function getToolVisual(id: string): ToolVisualSpec {
  return (
    TOOL_VISUALS[id] || {
      icon: <FileText className="w-5 h-5 text-white" />,
      gradientClass: 'from-blue-600 to-indigo-600 shadow-blue-600/25',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
    }
  );
}
