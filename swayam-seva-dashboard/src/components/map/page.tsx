'use client'; // This page must also be a Client Component to use hooks

import dynamic from 'next/dynamic';
import { useMemo, useState } from 'react';
import { useReports } from '@/context/ReportContext';
import { Report } from '@/types';

export default function MapPage() {
  // We use a dynamic import for the Map component. This is essential because Leaflet
  // needs access to the browser's 'window' object, which doesn't exist on the server.
  // 'ssr: false' tells Next.js to not even try rendering this component on the server.
  const Map = useMemo(() => dynamic(
    () => import('@/components/Map'),
    { 
      loading: () => <p className="text-center p-4">A map is loading...</p>,
      ssr: false 
    }
  ), []);

  const { reports } = useReports();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const handleMarkerClick = (report: Report) => {
    setSelectedReport(report);
  };

  return (
    <div>
        <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Live Map</h1>
        <div className="h-[75vh] w-full rounded-lg shadow-md overflow-hidden border dark:border-gray-700">
            <Map 
                reports={reports} 
                onMarkerClick={handleMarkerClick} 
                selectedReport={selectedReport} 
            />
        </div>
    </div>
  );
}