// src/components/calonsiswa/MapPickerWrapper.tsx
'use client';

import dynamic from 'next/dynamic';
import { ReactNode } from 'react';
import 'leaflet/dist/leaflet.css';

interface MapLocation {
  latitude: number;
  longitude: number;
  distance: number;
  address: string;
}

interface MapPickerProps {
  value?: MapLocation | null;
  onChange: (location: MapLocation) => void;
  disabled?: boolean;
}

// Dynamically import MapPicker with SSR disabled
const MapPickerDynamic = dynamic(
  () => import('./MapPicker'),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-96 bg-gray-100 rounded-lg">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    ),
  }
);



const MapPickerWrapper = ({ value, onChange, disabled = false }: MapPickerProps) => {
  return <MapPickerDynamic value={value} onChange={onChange} disabled={disabled} />;
};

export default MapPickerWrapper;
