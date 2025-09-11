'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Report } from '@/types';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { useEffect } from 'react';

// Import marker cluster CSS
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';

// This component handles the "pan and zoom" effect when a report is selected
function MapEffect({ report }: { report: Report | null }) {
    const map = useMap();
    useEffect(() => {
        if (report) {
            map.flyTo([report.location.lat, report.location.lng], 18, { // Zoom in to level 18
                animate: true,
                duration: 1.5
            });
        }
    }, [report, map]);

    return null;
}

// This function creates the custom colored/lettered icons
const getPriorityIcon = (priority: Report['priority'], category: string, isSelected: boolean) => {
  let colorClass = '';
  switch (priority) {
    case 'Urgent': colorClass = 'marker-red'; break;
    case 'High': colorClass = 'marker-orange'; break;
    case 'Medium': colorClass = 'marker-yellow'; break;
    case 'Low': colorClass = 'marker-green'; break;
    default: colorClass = 'bg-gray-500';
  }

  const letter = category.charAt(0).toUpperCase();
  const selectedClass = isSelected ? 'marker-selected' : ''; // Applies highlight style

  return new L.DivIcon({
    className: `circular-marker ${colorClass} ${selectedClass}`,
    iconSize: [24, 24],
    html: `<b>${letter}</b>`
  });
};

interface MapProps {
    reports: Report[];
    onMarkerClick: (report: Report) => void;
    selectedReport: Report | null;
}

export default function Map({ reports = [], onMarkerClick, selectedReport }: MapProps) {
    const position: [number, number] = [12.8238, 80.0437];

    return (
        <MapContainer key={reports.length} center={position} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            <MarkerClusterGroup>
                {reports.map(report => (
                    <Marker 
                        key={report.id} 
                        position={[report.location.lat, report.location.lng]} 
                        icon={getPriorityIcon(report.priority, report.category, report.id === selectedReport?.id)}
                        eventHandlers={{
                            click: () => {
                                onMarkerClick(report);
                            },
                        }}
                    >
                        <Popup><b>{report.title}</b></Popup>
                    </Marker>
                ))}
            </MarkerClusterGroup>

            <MapEffect report={selectedReport} />
        </MapContainer>
    );
}
