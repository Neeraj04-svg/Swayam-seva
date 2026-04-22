'use client';

import { useRef, useState, useCallback } from 'react';
import { Camera, Upload, X, ArrowLeft, Sparkles, Loader2, AlertCircle, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import Webcam from 'react-webcam';

interface StepPhotoCaptureProps {
  imageFile: File | null;
  imagePreview: string | null;
  isAnalyzing: boolean;
  analyzeError: string | null;
  onImageSelect: (file: File, preview: string) => void;
  onAnalyze: () => void;
  onBack: () => void;
}

export default function StepPhotoCapture({
  imagePreview,
  isAnalyzing,
  analyzeError,
  onImageSelect,
  onAnalyze,
  onBack,
}: StepPhotoCaptureProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const webcamRef = useRef<Webcam>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  const handleFileChange = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      onImageSelect(file, reader.result as string);
      setIsCameraOpen(false);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileChange(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  // Convert base64 to file
  const capturePhoto = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      // Convert base64 to blob/file
      fetch(imageSrc)
        .then(res => res.blob())
        .then(blob => {
          const file = new File([blob], "camera-capture.jpg", { type: "image/jpeg" });
          onImageSelect(file, imageSrc);
          setIsCameraOpen(false);
        });
    }
  }, [webcamRef, onImageSelect]);

  return (
    <div className="max-w-lg mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 dark:from-amber-500/20 dark:to-orange-500/20 mb-4">
          <Camera className="w-10 h-10 text-amber-600 dark:text-amber-400" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          Capture the Issue
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
          Take a clear photo of the civic issue. Our AI will analyze it automatically.
        </p>
      </div>

      {/* Upload Area */}
      <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        {isCameraOpen ? (
          <div className="relative bg-black aspect-video flex flex-col items-center justify-center">
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              videoConstraints={{ facingMode: "environment" }}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 px-4">
              <button
                onClick={() => setIsCameraOpen(false)}
                className="p-3 bg-gray-800/80 backdrop-blur text-white rounded-full hover:bg-gray-700 transition-colors"
              >
                <X size={20} />
              </button>
              <button
                onClick={capturePhoto}
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-full hover:shadow-lg transition-transform active:scale-95 flex items-center gap-2"
              >
                <Camera size={20} />
                Snap Photo
              </button>
            </div>
          </div>
        ) : !imagePreview ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`relative p-8 sm:p-12 flex flex-col items-center justify-center border-2 border-dashed rounded-2xl m-4 transition-all ${
              isDragging
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10'
                : 'border-gray-200 dark:border-gray-700 hover:border-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800/30'
            }`}
          >
            <div className="p-4 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
              <ImageIcon size={32} className="text-gray-400" />
            </div>
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Drag & drop your photo here
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">
              or choose one of the options below
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              {/* Camera Capture */}
              <button
                onClick={() => setIsCameraOpen(true)}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all active:scale-[0.98]"
              >
                <Camera size={18} />
                Open Camera
              </button>

              {/* File Upload */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 transition-all active:scale-[0.98]"
              >
                <Upload size={18} />
                Upload File
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileChange(file);
                }}
              />
            </div>
          </div>
        ) : (
          <div className="relative">
            {/* Image Preview */}
            <div className="relative aspect-video bg-gray-100 dark:bg-gray-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreview}
                alt="Captured civic issue"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Remove Image Button */}
            <button
              onClick={() => onImageSelect(null as unknown as File, '')}
              className="absolute top-3 right-3 p-2 bg-black/50 backdrop-blur-sm text-white rounded-full hover:bg-black/70 transition-colors"
            >
              <X size={16} />
            </button>

            {/* Image Info */}
            <div className="p-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-500" />
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Image captured successfully
                </p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setIsCameraOpen(true)}
                  className="text-sm text-amber-600 dark:text-amber-500 font-semibold hover:underline"
                >
                  Retake
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                >
                  Upload Instead
                </button>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileChange(file);
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Error */}
      {analyzeError && (
        <div className="mt-4 flex items-center gap-2 p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 animate-in fade-in slide-in-from-top-2">
          <AlertCircle size={18} className="text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-700 dark:text-red-300">{analyzeError}</p>
        </div>
      )}

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={onBack}
          className="flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-gray-600 dark:text-gray-400 border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all active:scale-[0.98]"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <button
          onClick={onAnalyze}
          disabled={!imagePreview || isAnalyzing}
          className="flex-1 group flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-600/20 hover:shadow-xl transition-all active:scale-[0.98]"
        >
          {isAnalyzing ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              AI is Analyzing...
            </>
          ) : (
            <>
              <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
              Analyze with AI
            </>
          )}
        </button>
      </div>
    </div>
  );
}
