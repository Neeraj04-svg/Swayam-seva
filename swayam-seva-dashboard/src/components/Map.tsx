'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import db from '@/data/db.json';
import { Report } from '@/types';

// 1. Create a custom icon using the paths from the public folder
const customIcon = new L.Icon({
    iconUrl: '/marker-icon.png',
    iconRetinaUrl: '/marker-icon-2x.png',
    shadowUrl: '/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});

export default function Map() {
    const { reports } = db as { reports: Report[] };
    const position: [number, number] = [12.8238, 80.0437]; // Default map center

    return (
        <MapContainer center={position} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {reports.map(report => (
                // 2. Pass the custom icon to every Marker
                <Marker key={report.id} position={[report.location.lat, report.location.lng]} icon={customIcon}>
                    <Popup>
                        <b>{report.title}</b><br />
                        Priority: {report.priority} <br />
                        Status: {report.status}
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}