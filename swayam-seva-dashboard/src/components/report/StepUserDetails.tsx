'use client';

import { User, Phone, ArrowRight, ShieldCheck } from 'lucide-react';

interface StepUserDetailsProps {
  userName: string;
  userPhone: string;
  onNameChange: (name: string) => void;
  onPhoneChange: (phone: string) => void;
  onNext: () => void;
}

export default function StepUserDetails({
  userName,
  userPhone,
  onNameChange,
  onPhoneChange,
  onNext,
}: StepUserDetailsProps) {
  const isValid = userName.trim().length >= 2 && userPhone.trim().length >= 10;

  return (
    <div className="max-w-lg mx-auto">
      {/* Header Card */}
      <div className="text-center mb-8">
        <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/20 mb-4">
          <ShieldCheck className="w-10 h-10 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          Your Details
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
          We need your information to keep you updated on the issue resolution.
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8 space-y-6">
        {/* Name Input */}
        <div>
          <label htmlFor="report-name" className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            <User size={16} />
            Full Name
          </label>
          <input
            id="report-name"
            type="text"
            value={userName}
            onChange={(e) => onNameChange(e.target.value)}
            className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none text-base"
            placeholder="Enter your full name"
          />
        </div>

        {/* Phone Input */}
        <div>
          <label htmlFor="report-phone" className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            <Phone size={16} />
            Phone Number
          </label>
          <div className="flex items-center gap-2">
            <span className="px-3 py-3.5 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-600 dark:text-gray-400 text-sm font-mono">
              +91
            </span>
            <input
              id="report-phone"
              type="tel"
              value={userPhone}
              onChange={(e) => onPhoneChange(e.target.value.replace(/\D/g, '').slice(0, 10))}
              className="flex-1 px-4 py-3.5 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none text-base font-mono"
              placeholder="98765 43210"
            />
          </div>
        </div>

        {/* Info Callout */}
        <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
          <ShieldCheck size={20} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
            Your data is secured with end-to-end encryption and is only shared with the relevant government department handling your complaint.
          </p>
        </div>
      </div>

      {/* Action */}
      <button
        onClick={onNext}
        disabled={!isValid}
        className="mt-6 w-full group flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 transition-all active:scale-[0.98]"
      >
        Continue to Photo
        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}
