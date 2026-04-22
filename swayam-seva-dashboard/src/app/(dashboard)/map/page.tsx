'use client'; 

import dynamic from 'next/dynamic';
import { useMemo, useState, useEffect, Suspense } from 'react';
import { useReports } from '@/context/ReportContext';
import { Report } from '@/types';
import { Calendar, Tag, User, X, Search } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
// The LogoutButton import has been removed

const Map = dynamic(
    () => import('@/components/Map'),
    { 
        loading: () => <p className="text-center p-4">A map is loading...</p>,
        ssr: false 
    }
);

function MapPageContent() {
    const { reports } = useReports();
    const searchParams = useSearchParams();
  
    const [selectedReport, setSelectedReport] = useState<Report | null>(null);
    const [selectedPriority, setSelectedPriority] = useState('All');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [showNoResultsModal, setShowNoResultsModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const categories = ['All', ...Array.from(new Set(reports.map(report => report.category)))];

    const filteredReports = useMemo(() => {
        return reports.filter(report => {
            const priorityMatch = selectedPriority === 'All' || report.priority === selectedPriority;
            const categoryMatch = selectedCategory === 'All' || report.category === selectedCategory;
            return priorityMatch && categoryMatch;
        });
    }, [reports, selectedPriority, selectedCategory]);
    
    useEffect(() => {
        const reportIdToView = searchParams.get('view');
        if (reportIdToView) {
            const report = reports.find(r => r.id === reportIdToView);
            if (report) {
                setSelectedReport(report);
            }
        }
    }, [searchParams, reports]);

    useEffect(() => {
        if (filteredReports.length === 0 && (selectedPriority !== 'All' || selectedCategory !== 'All')) {
          setShowNoResultsModal(true);
        } else {
          setShowNoResultsModal(false);
        }
    }, [filteredReports, selectedPriority, selectedCategory]);

    const handleCloseNoResultsModal = () => {
        setShowNoResultsModal(false);
        setSelectedPriority('All');
        setSelectedCategory('All');
    };
    
    const handleSearch = () => {
        if (!searchQuery.trim()) return;
        const query = searchQuery.toLowerCase();
        const result = reports.find(
            report => report.id.toLowerCase() === query || report.title.toLowerCase().includes(query)
        );
        if (result) {
            setSelectedReport(result);
        } else {
            alert('Report not found.');
        }
    };

    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-md px-3 w-full md:w-auto">
                    <Search className="text-gray-400" size={18} />
                    <input 
                        type="text"
                        placeholder="Search by ID or Title..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        className="h-10 bg-transparent focus:outline-none text-gray-900 w-full"
                    />
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <select value={selectedPriority} onChange={(e) => setSelectedPriority(e.target.value)} className="bg-white border border-gray-300 rounded-md px-3 py-2 text-gray-900 w-full">
                        <option value="All">Select Priority</option>
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Urgent</option>
                    </select>
                    <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="bg-white border border-gray-300 rounded-md px-3 py-2 text-gray-900 w-full">
                        {categories.map(category => (
                            <option key={category} value={category}>{category === 'All' ? 'Select Category' : category}</option>
                        ))}
                    </select>
                    {/* The LogoutButton has been removed from here */}
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[75vh]">
                <div className="w-full lg:w-1/3 h-[50vh] lg:h-full bg-white rounded-lg shadow-md p-6 border border-black overflow-y-auto">
                    {selectedReport ? (
                        <div>
                            <img src={selectedReport.imageUrl} alt={selectedReport.title} className="w-full h-40 object-cover rounded-md mb-4" />
                            <h2 className="text-xl font-bold text-gray-900">{selectedReport.title}</h2>
                            <p className="text-sm text-gray-500">ID: {selectedReport.id}</p>
                            <div className="border-t my-4"></div>
                            <p className="text-gray-700 mb-4">{selectedReport.description}</p>
                            <div className="space-y-2 text-sm text-gray-600">
                                <div className="flex items-center gap-2"><Tag size={16} /> <strong>Category:</strong> {selectedReport.category}</div>
                                <div className="flex items-center gap-2"><User size={16} /> <strong>By:</strong> {selectedReport.user.name}</div>
                                <div className="flex items-center gap-2"><Calendar size={16} /> <strong>On:</strong> {new Date(selectedReport.createdAt).toLocaleDateString()}</div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <p className="text-gray-500">Click a marker on the map to see details.</p>
                        </div>
                    )}
                </div>

                <div className="w-full lg:w-2/3 h-[60vh] lg:h-full rounded-lg shadow-md overflow-hidden border border-black z-10">
                    <Map 
                        reports={filteredReports} 
                        onMarkerClick={(report) => setSelectedReport(report)}
                        selectedReport={selectedReport}
                    />
                </div>
            </div>

            {showNoResultsModal && (
                <div 
                    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex justify-center items-center p-4"
                    onClick={handleCloseNoResultsModal}
                >
                    <div 
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-lg shadow-2xl w-full max-w-sm"
                    >
                        <div className="p-6 text-center">
                            <div className="flex justify-end">
                                <button onClick={handleCloseNoResultsModal} className="p-1 rounded-full text-red-500 hover:bg-red-100">
                                    <X size={20} />
                                </button>
                            </div>
                            <p className="text-lg font-medium text-gray-800 mt-2">
                                No Such Report Found
                            </p>
                            <p className="text-sm text-gray-500 mt-2">
                                Try adjusting your priority or category filters.
                            </p>
                            <button 
                                onClick={handleCloseNoResultsModal} 
                                className="mt-6 px-4 py-2 text-sm font-semibold text-gray-800 bg-white border border-gray-300 rounded-lg hover:bg-gray-100"
                            >
                                Close and Reset Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function MapPage() {
    return (
        <Suspense fallback={<div className="flex justify-center items-center h-[75vh]"><div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div></div>}>
            <MapPageContent />
        </Suspense>
    );
}