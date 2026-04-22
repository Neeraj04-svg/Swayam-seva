'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useReports } from '@/context/ReportContext';
import { AIAnalysis, Report } from '@/types';
import { ArrowLeft, User, Camera, Brain, MapPin, CheckCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';
import StepUserDetails from '@/components/report/StepUserDetails';
import StepPhotoCapture from '@/components/report/StepPhotoCapture';
import StepCategoryResult from '@/components/report/StepCategoryResult';
import StepDescriptionLocation from '@/components/report/StepDescriptionLocation';
import StepSubmitConfirmation from '@/components/report/StepSubmitConfirmation';

const STEPS = [
  { id: 1, label: 'Your Details', icon: User },
  { id: 2, label: 'Capture Photo', icon: Camera },
  { id: 3, label: 'AI Analysis', icon: Brain },
  { id: 4, label: 'Description', icon: MapPin },
  { id: 5, label: 'Confirm', icon: CheckCircle },
];

// Category → Department mapping
const CATEGORY_DEPT_MAP: Record<string, string> = {
  Sanitation: 'Sanitation',
  Roads: 'Public Works',
  Electricity: 'Electrical Services',
  Water: 'Public Works',
};

// Urgency → Priority mapping
const URGENCY_PRIORITY_MAP: Record<string, 'Low' | 'Medium' | 'High' | 'Urgent'> = {
  Low: 'Low',
  Medium: 'Medium',
  High: 'High',
};

export default function ReportIssuePage() {
  const router = useRouter();
  const { addReport } = useReports();

  const [currentStep, setCurrentStep] = useState(1);

  // Step 1 data
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');

  // Step 2 data
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Step 3 data
  const [aiResult, setAiResult] = useState<AIAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);

  // Step 4 data
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState<{ lat: number; lng: number }>({ lat: 12.8230, lng: 80.0443 });

  // Step 5 data
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const goNext = useCallback(() => setCurrentStep((s) => Math.min(s + 1, 5)), []);
  const goBack = useCallback(() => setCurrentStep((s) => Math.max(s - 1, 1)), []);

  // AI Analysis handler
  const handleAnalyze = useCallback(async () => {
    if (!imageFile) return;
    setIsAnalyzing(true);
    setAnalyzeError(null);

    try {
      const formData = new FormData();
      formData.append('image', imageFile);

      const response = await fetch('/api/analyze-issue', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis failed. Please try again.');
      }

      const data: AIAnalysis = await response.json();
      setAiResult(data);
      goNext();
    } catch (err) {
      setAnalyzeError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsAnalyzing(false);
    }
  }, [imageFile, goNext]);

  // Final submission
  const handleSubmit = useCallback(async () => {
    if (!aiResult || !imagePreview) return;
    setIsSubmitting(true);

    // Simulate JWT-authenticated submission
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const mockJwt = btoa(JSON.stringify({
      sub: userPhone,
      name: userName,
      iat: Date.now(),
      exp: Date.now() + 3600000,
    }));
    console.log('[JWT Token]', mockJwt);

    const newReport: Report = {
      id: `RPT${String(Date.now()).slice(-6)}`,
      title: aiResult.summary_for_staff,
      description: description || aiResult.summary_for_staff,
      category: aiResult.detected_category,
      priority: URGENCY_PRIORITY_MAP[aiResult.urgency] || 'Medium',
      department: CATEGORY_DEPT_MAP[aiResult.detected_category] || 'Other Departments',
      status: 'Pending',
      location,
      user: { name: userName, contact: userPhone },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      imageUrl: imagePreview,
      aiAnalysis: aiResult,
    };

    addReport(newReport);
    setIsSubmitted(true);
    setIsSubmitting(false);
  }, [aiResult, imagePreview, userName, userPhone, description, location, addReport]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-[#0a0a0a] dark:via-[#0d1117] dark:to-[#0a0a0a]">
      {/* Main Content Wrapper */}
      <div className="relative z-10 min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-[#0a0a0a]/70 border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link 
            href="/landing" 
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium hidden sm:inline">Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-blue-600" />
            <h1 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">Report an Issue</h1>
          </div>
          <div className="w-16" /> {/* Spacer for centering */}
        </div>
      </nav>

      {/* Progress Steps */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="flex items-center justify-between relative">
          {/* Connection Line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-800" />
          <div 
            className="absolute top-5 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-700 ease-out"
            style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
          />

          {STEPS.map((step) => {
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            const StepIcon = step.icon;

            return (
              <div key={step.id} className="relative flex flex-col items-center z-10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isCompleted
                      ? 'bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/30 scale-100'
                      : isActive
                      ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-110 ring-4 ring-blue-500/20'
                      : 'bg-white dark:bg-gray-900 text-gray-400 border-2 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle size={18} />
                  ) : (
                    <StepIcon size={18} />
                  )}
                </div>
                <span
                  className={`mt-2 text-xs font-semibold transition-colors hidden sm:block ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : isCompleted
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content Area */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {currentStep === 1 && (
            <StepUserDetails
              userName={userName}
              userPhone={userPhone}
              onNameChange={setUserName}
              onPhoneChange={setUserPhone}
              onNext={goNext}
            />
          )}

          {currentStep === 2 && (
            <StepPhotoCapture
              imageFile={imageFile}
              imagePreview={imagePreview}
              isAnalyzing={isAnalyzing}
              analyzeError={analyzeError}
              onImageSelect={(file, preview) => {
                setImageFile(file);
                setImagePreview(preview);
              }}
              onAnalyze={handleAnalyze}
              onBack={goBack}
            />
          )}

          {currentStep === 3 && aiResult && (
            <StepCategoryResult
              analysis={aiResult}
              imagePreview={imagePreview}
              onNext={goNext}
              onRetake={() => {
                setAiResult(null);
                setImageFile(null);
                setImagePreview(null);
                setCurrentStep(2);
              }}
            />
          )}

          {currentStep === 4 && (
            <StepDescriptionLocation
              description={description}
              location={location}
              onDescriptionChange={setDescription}
              onLocationChange={setLocation}
              onNext={goNext}
              onBack={goBack}
            />
          )}

          {currentStep === 5 && (
            <StepSubmitConfirmation
              userName={userName}
              userPhone={userPhone}
              imagePreview={imagePreview}
              analysis={aiResult}
              description={description}
              location={location}
              isSubmitting={isSubmitting}
              isSubmitted={isSubmitted}
              onSubmit={handleSubmit}
              onBack={goBack}
              onGoHome={() => router.push('/landing')}
            />
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
