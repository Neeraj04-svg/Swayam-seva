'use client';

import { useState, useCallback, useEffect } from 'react';
import { ArrowLeft, ArrowRight, MapPin, FileText, Crosshair } from 'lucide-react';

interface StepDescriptionLocationProps {
  description: string;
  location: { lat: number; lng: number };
  onDescriptionChange: (desc: string) => void;
  onLocationChange: (loc: { lat: number; lng: number }) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepDescriptionLocation({
  description,
  location,
  onDescriptionChange,
  onLocationChange,
  onNext,
  onBack,
}: StepDescriptionLocationProps) {
  const [isLocating, setIsLocating] = useState(false);

  const handleGetCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        onLocationChange({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setIsLocating(false);
      },
      () => {
        setIsLocating(false);
      },
      { enableHighAccuracy: true }
    );
  }, [onLocationChange]);

  // Try to get location on mount
  useEffect(() => {
    if (location.lat === 12.8230 && location.lng === 80.0443) {
      handleGetCurrentLocation();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="max-w-lg mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 mb-4">
          <FileText className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          Add Details
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
          Describe the issue and confirm the location on the map.
        </p>
      </div>

      <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8 space-y-6">
        {/* Description */}
        <div>
          <label htmlFor="report-description" className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            <FileText size={16} />
            Write Description
          </label>
          <textarea
            id="report-description"
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all outline-none text-sm resize-none"
            placeholder="Describe the issue in detail — e.g., 'Large pothole near the intersection causing traffic hazard. Approximately 2 feet wide.'"
          />
          <p className="text-xs text-gray-400 mt-1">
            {description.length}/500 characters (optional but recommended)
          </p>
        </div>

        {/* Location Section */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            <MapPin size={16} />
            Mark Location
          </label>

          {/* Map Preview */}
          <div className="relative w-full h-56 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900">
            {/* Using OpenStreetMap static tile */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://staticmap.openstreetmap.de/staticmap.php?center=${location.lat},${location.lng}&zoom=15&size=600x300&markers=${location.lat},${location.lng},red-pushpin`}
              alt="Location map"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback if static map fails
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            {/* Fallback pin overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="flex flex-col items-center">
                <MapPin size={32} className="text-red-500 drop-shadow-lg -mb-1" />
                <div className="w-2 h-2 rounded-full bg-red-500 shadow-lg" />
              </div>
            </div>
          </div>

          {/* Location Coordinates */}
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-lg">
                {location.lat.toFixed(4)}° N, {location.lng.toFixed(4)}° E
              </span>
            </div>
            <button
              onClick={handleGetCurrentLocation}
              disabled={isLocating}
              className="flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors disabled:opacity-50"
            >
              <Crosshair size={14} className={isLocating ? 'animate-spin' : ''} />
              {isLocating ? 'Locating...' : 'Use My Location'}
            </button>
          </div>

          {/* Manual Lat/Lng Input */}
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="lat-input" className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">
                Latitude
              </label>
              <input
                id="lat-input"
                type="number"
                step="0.0001"
                value={location.lat}
                onChange={(e) => onLocationChange({ ...location, lat: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-mono text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label htmlFor="lng-input" className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">
                Longitude
              </label>
              <input
                id="lng-input"
                type="number"
                step="0.0001"
                value={location.lng}
                onChange={(e) => onLocationChange({ ...location, lng: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-mono text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>
      </div>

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
          onClick={onNext}
          className="flex-1 group flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-600/20 hover:shadow-xl transition-all active:scale-[0.98]"
        >
          Review & Submit
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
