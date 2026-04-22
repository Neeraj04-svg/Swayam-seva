'use client';

import { useState } from 'react';
import { Report } from '@/types';
import { MapPin, User, Calendar, MoreVertical, Map, Heart, Star } from 'lucide-react';
import Link from 'next/link';

// Helper functions for styling tags (remain the same)
const getStatusColor = (status: Report['status']) => {
  switch (status) {
    case 'Pending': return 'bg-yellow-100 text-yellow-800';
    case 'In Progress': return 'bg-blue-100 text-blue-800';
    case 'Resolved': return 'bg-green-100 text-green-800';
    case 'Rejected': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

// We will convert priority to a 5-star rating
const renderPriorityStars = (priority: Report['priority']) => {
  let stars = 1;
  if (priority === 'Medium') stars = 2;
  if (priority === 'High') stars = 4;
  if (priority === 'Urgent') stars = 5;

  return (
    <div className="flex items-center gap-0.5" title={`Priority: ${priority}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star 
          key={star} 
          size={14} 
          className={star <= stars ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700'} 
        />
      ))}
    </div>
  );
};

interface ReportCardProps {
  report: Report;
  onCardClick: () => void;
  onAcknowledge?: () => void;
  onAssign?: () => void;
  onReject?: () => void;
}

export default function ReportCard({ report, onCardClick, onAcknowledge, onAssign, onReject }: ReportCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white dark:bg-[#111] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col overflow-hidden hover:shadow-md transition-shadow relative">
        {/* Heart/Favorite Icon */}
        <button 
          onClick={(e) => { e.stopPropagation(); setIsFavorite(!isFavorite); }}
          className="absolute top-3 right-3 z-10 p-2 bg-white/50 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 transition-colors"
        >
          <Heart size={18} className={isFavorite ? 'fill-red-500 text-red-500' : ''} />
        </button>

        {/* Main clickable area of the card */}
        <div onClick={onCardClick} className="cursor-pointer text-left w-full h-full flex flex-col flex-grow">
            <img src={report.imageUrl} alt={report.title} className="w-full h-40 object-cover" />
            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">{report.category}</span>
                    <span className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full ${getStatusColor(report.status)}`}>
                        {report.status}
                    </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate" title={report.title}>{report.title}</h3>
                <div className="mt-2 mb-3">
                  {renderPriorityStars(report.priority)}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 flex-grow line-clamp-2 leading-relaxed">{report.description}</p>
                
                <div className="border-t border-gray-100 dark:border-gray-800 my-4"></div>
                <div className="space-y-2.5 text-xs text-gray-500 dark:text-gray-400 font-medium pt-1">
                    <div className="flex items-center gap-2"><User size={14} className="text-gray-400" /><span>{report.user.name}</span></div>
                    <div className="flex items-center gap-2"><MapPin size={14} className="text-gray-400" /><span>{report.location.lat.toFixed(4)}, {report.location.lng.toFixed(4)}</span></div>
                    <div className="flex items-center gap-2"><Calendar size={14} className="text-gray-400" /><span>Created: {new Date(report.createdAt).toLocaleDateString()}</span></div>
                </div>

                <div className="border-t border-gray-100 dark:border-gray-800 my-4"></div>

                <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400 font-mono bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded">ID: {report.id}</span>
                    <div className="relative" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
                        >
                            <MoreVertical size={18} />
                        </button>
                        {isMenuOpen && (
                        <div className="absolute right-0 bottom-full mb-2 w-48 bg-white dark:bg-[#1a1a1a] border border-gray-100 dark:border-gray-800 rounded-xl shadow-xl z-20 py-1 overflow-hidden">
                            <Link href={`/map?view=${report.id}`} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors font-medium">
                                <Map size={16} className="text-blue-500" /> View on Map
                            </Link>
                        </div>
                        )}
                    </div>
                </div>
            </div>
        </div>

        {/* Action Buttons Container */}
        <div className="p-3 bg-gray-50 dark:bg-[#1a1a1a] border-t border-gray-100 dark:border-gray-800" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-3 gap-2">
                <button onClick={onAcknowledge || (() => {})} disabled={!onAcknowledge} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-blue-600 dark:text-blue-400 text-xs font-bold py-2.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed">Ack</button>
                <button onClick={onAssign || (() => {})} disabled={!onAssign} className="bg-blue-600 text-white text-xs font-bold py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm">Assign</button>
                <button onClick={onReject || (() => {})} disabled={!onReject} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-red-600 dark:text-red-400 text-xs font-bold py-2.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed">Reject</button>
            </div>
        </div>
    </div>
  );
}

