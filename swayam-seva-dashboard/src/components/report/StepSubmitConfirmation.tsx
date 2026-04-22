'use client';

import { AIAnalysis } from '@/types';
import {
  ArrowLeft,
  Send,
  Loader2,
  CheckCircle,
  User,
  Phone,
  MapPin,
  Tag,
  FileText,
  Brain,
  ShieldCheck,
  Sparkles,
  Home,
} from 'lucide-react';
import Link from 'next/link';

interface StepSubmitConfirmationProps {
  userName: string;
  userPhone: string;
  imagePreview: string | null;
  analysis: AIAnalysis | null;
  description: string;
  location: { lat: number; lng: number };
  isSubmitting: boolean;
  isSubmitted: boolean;
  onSubmit: () => void;
  onBack: () => void;
  onGoHome: () => void;
}

export default function StepSubmitConfirmation({
  userName,
  userPhone,
  imagePreview,
  analysis,
  description,
  location,
  isSubmitting,
  isSubmitted,
  onSubmit,
  onBack,
  onGoHome,
}: StepSubmitConfirmationProps) {
  // --- SUCCESS STATE ---
  if (isSubmitted) {
    return (
      <div className="max-w-lg mx-auto text-center">
        {/* Success Animation */}
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 animate-ping opacity-20" />
          <div className="relative inline-flex p-6 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 shadow-2xl shadow-emerald-500/30 animate-in zoom-in duration-500">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200 fill-mode-both">
          Report Submitted Successfully!
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-3 text-sm max-w-md mx-auto animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300 fill-mode-both">
          Your civic issue report has been received and will be routed to the
          <span className="font-semibold text-blue-600 dark:text-blue-400"> relevant department</span>.
          You will receive updates via SMS.
        </p>

        {/* Token Info */}
        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700 animate-in fade-in duration-500 delay-500 fill-mode-both">
          <div className="flex items-center gap-2 justify-center mb-2">
            <ShieldCheck size={16} className="text-emerald-600" />
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              JWT Authenticated Submission
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Your report was securely submitted with end-to-end authentication.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-700 fill-mode-both">
          <button
            onClick={onGoHome}
            className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98]"
          >
            <Home size={18} />
            Go Home
          </button>
          <Link
            href="/"
            className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-gray-700 dark:text-gray-300 border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all active:scale-[0.98]"
          >
            <Sparkles size={18} />
            Track Reports
          </Link>
        </div>
      </div>
    );
  }

  // --- REVIEW STATE ---
  return (
    <div className="max-w-lg mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 dark:from-green-500/20 dark:to-emerald-500/20 mb-4">
          <Send className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          Review & Submit
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
          Please review the details below before final submission.
        </p>
      </div>

      {/* Review Card */}
      <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        {/* Image Preview */}
        {imagePreview && (
          <div className="relative aspect-video bg-gray-100 dark:bg-gray-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imagePreview} alt="Issue preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            {analysis && (
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 dark:bg-black/70 text-gray-800 dark:text-gray-200 backdrop-blur-sm">
                  {analysis.detected_category}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${
                  analysis.urgency === 'High' 
                    ? 'bg-red-500/90 text-white' 
                    : analysis.urgency === 'Medium' 
                    ? 'bg-amber-500/90 text-white' 
                    : 'bg-green-500/90 text-white'
                }`}>
                  {analysis.urgency} Priority
                </span>
              </div>
            )}
          </div>
        )}

        {/* Details Grid */}
        <div className="p-5 space-y-4">
          {/* User Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-2">
              <User size={16} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Name</p>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{userName}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Phone size={16} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Phone</p>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">+91 {userPhone}</p>
              </div>
            </div>
          </div>

          <hr className="border-gray-100 dark:border-gray-800" />

          {/* AI Summary */}
          {analysis && (
            <div className="flex items-start gap-2">
              <Brain size={16} className="text-purple-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">AI Summary</p>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{analysis.summary_for_staff}</p>
              </div>
            </div>
          )}

          {/* Description */}
          {description && (
            <div className="flex items-start gap-2">
              <FileText size={16} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Your Description</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">{description}</p>
              </div>
            </div>
          )}

          {/* Location */}
          <div className="flex items-start gap-2">
            <MapPin size={16} className="text-red-500 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Location</p>
              <p className="text-sm font-mono text-gray-700 dark:text-gray-300">
                {location.lat.toFixed(4)}° N, {location.lng.toFixed(4)}° E
              </p>
            </div>
          </div>

          {/* Tags */}
          {analysis && analysis.tags && analysis.tags.length > 0 && (
            <div className="flex items-start gap-2">
              <Tag size={16} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Tags</p>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={onBack}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-gray-600 dark:text-gray-400 border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all active:scale-[0.98] disabled:opacity-50"
        >
          <ArrowLeft size={18} />
          Back
        </button>
        <button
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex-1 group flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-green-600/20 hover:shadow-xl transition-all active:scale-[0.98]"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <ShieldCheck size={18} />
              Submit Report
            </>
          )}
        </button>
      </div>
    </div>
  );
}
