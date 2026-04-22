'use client';

import { AIAnalysis } from '@/types';
import {
  Trash2,
  Truck,
  Zap,
  Droplets,
  ArrowRight,
  RotateCcw,
  ShieldAlert,
  Tag,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Brain,
} from 'lucide-react';

interface StepCategoryResultProps {
  analysis: AIAnalysis;
  imagePreview: string | null;
  onNext: () => void;
  onRetake: () => void;
}

const CATEGORY_CONFIG = {
  Sanitation: {
    icon: Trash2,
    gradient: 'from-emerald-500 to-green-600',
    bgGlow: 'shadow-emerald-500/30',
    lightBg: 'bg-emerald-50 dark:bg-emerald-900/10',
    borderColor: 'border-emerald-300 dark:border-emerald-700',
    textColor: 'text-emerald-700 dark:text-emerald-400',
    description: 'Waste, clogged drains, or garbage issues',
  },
  Roads: {
    icon: Truck,
    gradient: 'from-amber-500 to-orange-600',
    bgGlow: 'shadow-amber-500/30',
    lightBg: 'bg-amber-50 dark:bg-amber-900/10',
    borderColor: 'border-amber-300 dark:border-amber-700',
    textColor: 'text-amber-700 dark:text-amber-400',
    description: 'Potholes, cracks, or sidewalk damage',
  },
  Electricity: {
    icon: Zap,
    gradient: 'from-yellow-500 to-amber-600',
    bgGlow: 'shadow-yellow-500/30',
    lightBg: 'bg-yellow-50 dark:bg-yellow-900/10',
    borderColor: 'border-yellow-300 dark:border-yellow-700',
    textColor: 'text-yellow-700 dark:text-yellow-400',
    description: 'Street lights or hazardous wiring',
  },
  Water: {
    icon: Droplets,
    gradient: 'from-blue-500 to-cyan-600',
    bgGlow: 'shadow-blue-500/30',
    lightBg: 'bg-blue-50 dark:bg-blue-900/10',
    borderColor: 'border-blue-300 dark:border-blue-700',
    textColor: 'text-blue-700 dark:text-blue-400',
    description: 'Burst pipes or water logging',
  },
};

const URGENCY_CONFIG = {
  High: {
    color: 'text-red-600 dark:text-red-400',
    bg: 'bg-red-50 dark:bg-red-900/10',
    border: 'border-red-200 dark:border-red-900/30',
    icon: AlertTriangle,
  },
  Medium: {
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-900/10',
    border: 'border-amber-200 dark:border-amber-900/30',
    icon: AlertTriangle,
  },
  Low: {
    color: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-50 dark:bg-green-900/10',
    border: 'border-green-200 dark:border-green-900/30',
    icon: CheckCircle2,
  },
};

export default function StepCategoryResult({
  analysis,
  imagePreview,
  onNext,
  onRetake,
}: StepCategoryResultProps) {
  // --- INVALID IMAGE ---
  if (!analysis.is_valid) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-red-500/10 to-rose-500/10 dark:from-red-500/20 dark:to-rose-500/20 mb-4 animate-in zoom-in duration-500">
            <XCircle className="w-10 h-10 text-red-500" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            Image Not Valid
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm max-w-md mx-auto">
            Our AI could not identify a valid civic issue in your photo.
          </p>
        </div>

        {/* Rejection Card */}
        <div className="bg-white dark:bg-[#111] rounded-2xl border border-red-200 dark:border-red-900/30 shadow-sm overflow-hidden">
          {imagePreview && (
            <div className="relative aspect-video bg-gray-100 dark:bg-gray-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imagePreview} alt="Rejected photo" className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <div className="flex items-center gap-2 text-white">
                  <ShieldAlert size={20} />
                  <span className="font-bold">AI Rejection</span>
                  {analysis.rejection_code && (
                    <span className="ml-2 px-2 py-0.5 rounded text-[10px] font-mono bg-red-500/80 text-white">
                      {analysis.rejection_code}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
          <div className="p-6">
            <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30">
              <ShieldAlert size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-700 dark:text-red-400 mb-1">Reason for Rejection</p>
                <p className="text-sm text-red-600 dark:text-red-300">{analysis.rejection_reason}</p>
                {analysis.needs_human_review && (
                  <p className="mt-2 text-xs font-semibold text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-900/20 inline-block px-2 py-1 rounded">
                    Flagged for Human Review
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onRetake}
          className="mt-6 w-full group flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98]"
        >
          <RotateCcw size={18} className="group-hover:-rotate-45 transition-transform" />
          Retake Photo
        </button>
      </div>
    );
  }

  // --- VALID IMAGE ---
  const categoryName = analysis.detected_category || 'Others';
  const category = CATEGORY_CONFIG[categoryName as keyof typeof CATEGORY_CONFIG] || CATEGORY_CONFIG.Sanitation;
  const urgencyLevel = analysis.urgency || 'Medium';
  const urgency = URGENCY_CONFIG[urgencyLevel];
  const CategoryIcon = category.icon;
  const UrgencyIcon = urgency.icon;

  return (
    <div className="max-w-lg mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-green-500/10 dark:from-emerald-500/20 dark:to-green-500/20 mb-4 animate-in zoom-in duration-500">
          <Brain className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          AI Analysis Complete
        </h2>
        <div className="flex items-center justify-center gap-2 mt-2">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Automatically classified and prioritized.
          </p>
          {analysis.confidence_score !== null && (
            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
              analysis.confidence_score >= 85 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
              analysis.confidence_score >= 60 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
              'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            }`}>
              {analysis.confidence_score}% Confidence
            </span>
          )}
        </div>
      </div>

      {/* Category Cards Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {(Object.keys(CATEGORY_CONFIG) as Array<keyof typeof CATEGORY_CONFIG>).map((cat) => {
          const config = CATEGORY_CONFIG[cat];
          const Icon = config.icon;
          const isSelected = cat === analysis.detected_category;

          return (
            <div
              key={cat}
              className={`relative p-4 rounded-2xl border-2 transition-all duration-500 ${
                isSelected
                  ? `${config.borderColor} ${config.lightBg} shadow-lg ${config.bgGlow} scale-[1.03]`
                  : 'border-gray-100 dark:border-gray-800 bg-white dark:bg-[#111] opacity-50'
              }`}
            >
              {/* Glow Ring for Selected */}
              {isSelected && (
                <div className="absolute -top-1 -right-1">
                  <span className="relative flex h-5 w-5">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-gradient-to-r ${config.gradient} opacity-50`}></span>
                    <span className={`relative inline-flex rounded-full h-5 w-5 bg-gradient-to-r ${config.gradient} items-center justify-center`}>
                      <CheckCircle2 size={12} className="text-white" />
                    </span>
                  </span>
                </div>
              )}

              <div className={`p-2 rounded-xl bg-gradient-to-br ${config.gradient} w-fit mb-2`}>
                <Icon size={20} className="text-white" />
              </div>
              <h3 className={`text-sm font-bold ${isSelected ? config.textColor : 'text-gray-500 dark:text-gray-400'}`}>
                {cat}
              </h3>
              {isSelected && analysis.detected_sub_category && (
                <p className={`text-xs font-semibold mt-1 ${config.textColor} opacity-80`}>
                  ↳ {analysis.detected_sub_category}
                </p>
              )}
              {!isSelected && (
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 leading-tight">
                  {config.description}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* AI Details Card */}
      <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        {/* Urgency Banner */}
        <div className={`flex flex-col gap-1 p-4 ${urgency.bg} border-b ${urgency.border}`}>
          <div className="flex items-center gap-3">
            <UrgencyIcon size={18} className={urgency.color} />
            <p className={`text-xs font-bold uppercase tracking-wider ${urgency.color}`}>
              {urgencyLevel} Priority
            </p>
          </div>
          {analysis.urgency_reason && (
            <p className={`text-xs mt-1 ${urgency.color} opacity-90`}>
              {analysis.urgency_reason}
            </p>
          )}
        </div>

        {/* Summary */}
        <div className="p-5 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase text-gray-400 dark:text-gray-500 tracking-wider mb-1">
              AI Summary
            </p>
            <p className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-relaxed">
              {analysis.summary_for_staff}
            </p>
          </div>

          {/* Recommendations & Scope */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {analysis.affected_scope && (
              <div>
                 <p className="text-xs font-bold uppercase text-gray-400 dark:text-gray-500 tracking-wider mb-1">
                  Scope
                 </p>
                 <p className="text-sm text-gray-700 dark:text-gray-300">
                  {analysis.affected_scope}
                 </p>
              </div>
            )}
            {analysis.estimated_resolution_hours !== null && (
              <div>
                 <p className="text-xs font-bold uppercase text-gray-400 dark:text-gray-500 tracking-wider mb-1">
                  Est. Resolution
                 </p>
                 <p className="text-sm text-gray-700 dark:text-gray-300">
                  ~{analysis.estimated_resolution_hours} Hours
                 </p>
              </div>
            )}
          </div>
          
          {analysis.recommended_action && (
            <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
               <p className="text-xs font-bold uppercase text-gray-400 dark:text-gray-500 tracking-wider mb-1">
                Recommended Action
               </p>
               <p className="text-sm text-gray-700 dark:text-gray-300">
                {analysis.recommended_action}
               </p>
            </div>
          )}

          {/* Tags */}
          <div>
            <p className="text-xs font-bold uppercase text-gray-400 dark:text-gray-500 tracking-wider mb-2 flex items-center gap-1">
              <Tag size={12} /> Generated Tags
            </p>
            <div className="flex flex-wrap gap-2">
              {analysis.tags?.map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={onRetake}
          className="flex items-center justify-center gap-2 py-4 px-5 rounded-xl font-semibold text-gray-600 dark:text-gray-400 border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all active:scale-[0.98]"
        >
          <RotateCcw size={16} />
          Retake
        </button>
        <button
          onClick={onNext}
          className="flex-1 group flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 shadow-lg shadow-emerald-600/20 hover:shadow-xl transition-all active:scale-[0.98]"
        >
          Continue
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
