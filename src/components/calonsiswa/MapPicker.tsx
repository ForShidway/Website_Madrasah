'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { SCHOOL_LOCATION, calculateDistance, reverseGeocode } from '@/src/constants/schoolLocation';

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

const MapPicker = ({ value, onChange, disabled = false }: MapPickerProps) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);
  const schoolMarkerRef = useRef<any>(null);
  const polylineRef = useRef<any>(null);
  const leafletRef = useRef<any>(null);

  const [isLeafletLoaded, setIsLeafletLoaded] = useState(false);
  const [isMapInitialized, setIsMapInitialized] = useState(false);
  const [address, setAddress] = useState(value?.address || 'Pilih lokasi rumah di peta');

  // --- 1. Effect: Load Leaflet library ---
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const loadLeaflet = async () => {
      try {
        const L = (await import('leaflet')) as any;
        
        // await import('leaflet/dist/leaflet.css');

        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
          iconUrl: require('leaflet/dist/images/marker-icon.png'),
          shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
        });

        leafletRef.current = L;
        setIsLeafletLoaded(true);
      } catch (error) {
        console.error('Error loading Leaflet:', error);
      }
    };
    loadLeaflet();
  }, []);

  // --- 2. Effect: Initialize Map ---
  useEffect(() => {
    if (!isLeafletLoaded || !mapContainerRef.current || mapRef.current) return;

    const L = leafletRef.current;
    mapRef.current = L.map(mapContainerRef.current).setView(
      [SCHOOL_LOCATION.latitude, SCHOOL_LOCATION.longitude],
      SCHOOL_LOCATION.zoom
    );

    L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: '',
      maxZoom: 18,
    }).addTo(mapRef.current);

    schoolMarkerRef.current = L.marker([SCHOOL_LOCATION.latitude, SCHOOL_LOCATION.longitude])
      .addTo(mapRef.current)
      .bindPopup(`<strong>${SCHOOL_LOCATION.name}</strong>`);
    
    setIsMapInitialized(true);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        setIsMapInitialized(false);
      }
    };
  }, [isLeafletLoaded]);

  // --- 3. Effect: Update marker and line based on `value` prop ---
  useEffect(() => {
    if (!isMapInitialized) return;
    
    const L = leafletRef.current;

    if (userMarkerRef.current) mapRef.current.removeLayer(userMarkerRef.current);
    if (polylineRef.current) mapRef.current.removeLayer(polylineRef.current);

    if (value) {
      const { latitude, longitude, address: valueAddress } = value;
      
      userMarkerRef.current = L.marker([latitude, longitude])
        .addTo(mapRef.current)
        .bindPopup(`<strong>Lokasi Rumah</strong><br/>${valueAddress}`);

      polylineRef.current = L.polyline(
        [[latitude, longitude], [SCHOOL_LOCATION.latitude, SCHOOL_LOCATION.longitude]],
        { color: 'red', weight: 2, opacity: 0.7, dashArray: '5, 5' }
      ).addTo(mapRef.current);
        
      const group = L.featureGroup([userMarkerRef.current, schoolMarkerRef.current]);
      mapRef.current.fitBounds(group.getBounds().pad(0.1), { maxZoom: 18, animate: true });
      
      setAddress(valueAddress);
    } else {
        setAddress('Pilih lokasi rumah di peta');
    }
  }, [value, isMapInitialized]);

  // --- 4. Effect: Handle map click events ---
  const onMapClick = useCallback((e: any) => {
    const { lat, lng } = e.latlng;
    const distance = calculateDistance(lat, lng);
    const latFixed = parseFloat(lat.toFixed(6));
    const lngFixed = parseFloat(lng.toFixed(6));

    // --- IMMEDIATE UPDATE ---
    // Update the state immediately with a temporary address.
    // This will cause the marker to appear instantly.
    onChange({
        latitude: latFixed,
        longitude: lngFixed,
        distance: distance,
        address: 'Mencari alamat...', // Placeholder
    });

    // --- BACKGROUND UPDATE ---
    // Now, get the real address and update the state again.
    reverseGeocode(lat, lng).then(finalAddress => {
        onChange({
            latitude: latFixed,
            longitude: lngFixed,
            distance: distance,
            address: finalAddress,
        });
    });
  }, [onChange]);

  useEffect(() => {
    if (!isMapInitialized || disabled) return;

    mapRef.current.on('click', onMapClick);

    return () => {
      if (mapRef.current) {
        mapRef.current.off('click', onMapClick);
      }
    };
  }, [isMapInitialized, disabled, onMapClick]);


  return (
    <div className="w-full">
      {!isLeafletLoaded && (
        <div className="flex items-center justify-center h-96 bg-gray-100 rounded-lg">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        </div>
      )}
      <div
        ref={mapContainerRef}
        style={{
          height: '400px',
          width: '100%',
          borderRadius: '0.5rem',
          opacity: isLeafletLoaded ? 1 : 0,
          transition: 'opacity 0.3s',
        }}
        className="border-2 border-gray-300"
      />
      <div className="mt-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">📍 Lokasi Terpilih:</span> {address}
        </p>
        {value && (
          <p className="text-xs text-blue-700 mt-2">
            <span className="font-semibold">📏 Jarak ke Sekolah:</span> {value.distance} km
          </p>
        )}
      </div>
      {!value && !disabled && (
          <p className="text-xs text-gray-500 mt-2">Klik pada peta untuk memilih lokasi rumah Anda.</p>
      )}
    </div>
  );
};

export default MapPicker;
