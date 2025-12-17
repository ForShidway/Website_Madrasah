'use client';

import { useEffect, useRef, useState } from 'react';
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
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const userMarker = useRef<any>(null);
  const schoolMarker = useRef<any>(null);
  const polyline = useRef<any>(null);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState(value?.address || 'Pilih lokasi rumah di peta');
  const leafletRef = useRef<any>(null);

  // Load Leaflet library
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const loadLeaflet = async () => {
      try {
        const L = (await import('leaflet')) as any;
        
        // @ts-expect-error - CSS import at runtime
        await import('leaflet/dist/leaflet.css');

        // Fix for default icon paths in Next.js
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
          iconUrl: require('leaflet/dist/images/marker-icon.png'),
          shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
        });

        leafletRef.current = L;
        setLoading(false);
      } catch (error) {
        console.error('Error loading Leaflet:', error);
        setLoading(false);
      }
    };

    loadLeaflet();
  }, []);

  useEffect(() => {
    if (!leafletRef.current || !mapContainer.current || map.current) return;

    const L = leafletRef.current;
    const initMap = () => {
      // Initialize map centered on school
      map.current = L.map(mapContainer.current).setView(
        [SCHOOL_LOCATION.latitude, SCHOOL_LOCATION.longitude],
        SCHOOL_LOCATION.zoom
      );

      // Add Esri World Imagery tiles (satellite view)
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
        maxZoom: 19,
      }).addTo(map.current);

      // School marker (statis - warna biru)
      const schoolIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      });

      schoolMarker.current = L.marker(
        [SCHOOL_LOCATION.latitude, SCHOOL_LOCATION.longitude],
        { icon: schoolIcon }
      )
        .addTo(map.current)
        .bindPopup(`<strong>${SCHOOL_LOCATION.name}</strong><br/>${SCHOOL_LOCATION.address}`, {
          closeButton: false,
        })
        .openPopup();

      // User marker (dinamis - warna merah)
      const userIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      });

      // Jika ada nilai sebelumnya, tampilkan marker
      if (value) {
        userMarker.current = L.marker([value.latitude, value.longitude], { icon: userIcon })
          .addTo(map.current)
          .bindPopup(`<strong>Lokasi Rumah</strong><br/>${value.address}`);

        // Draw polyline (garis penghubung)
        polyline.current = L.polyline(
          [[value.latitude, value.longitude], [SCHOOL_LOCATION.latitude, SCHOOL_LOCATION.longitude]],
          { color: 'red', weight: 2, opacity: 0.7, dashArray: '5, 5' }
        ).addTo(map.current);

        // Fit bounds
        const group = L.featureGroup([userMarker.current, schoolMarker.current]);
        map.current.fitBounds(group.getBounds().pad(0.1));

        setAddress(value.address);
      }

      // Map click handler
      if (!disabled) {
        const onMapClick = async (e: any) => {
          const { lat, lng } = e.latlng;

          // Remove previous user marker
          if (userMarker.current) {
            map.current.removeLayer(userMarker.current);
          }

          // Add new user marker
          userMarker.current = L.marker([lat, lng], { icon: userIcon })
            .addTo(map.current)
            .bindPopup(`<strong>Lokasi Rumah</strong><br/>Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}`);

          // Remove previous polyline
          if (polyline.current) {
            map.current.removeLayer(polyline.current);
          }

          // Draw new polyline
          polyline.current = L.polyline(
            [[lat, lng], [SCHOOL_LOCATION.latitude, SCHOOL_LOCATION.longitude]],
            { color: 'red', weight: 2, opacity: 0.7, dashArray: '5, 5' }
          ).addTo(map.current);

          // Calculate distance
          const distance = calculateDistance(lat, lng);

          // Get address via reverse geocoding
          const addr = await reverseGeocode(lat, lng);
          setAddress(addr);

          // Fit bounds
          const group = L.featureGroup([userMarker.current, schoolMarker.current]);
          map.current.fitBounds(group.getBounds().pad(0.1));

          // Callback
          onChange({
            latitude: parseFloat(lat.toFixed(6)),
            longitude: parseFloat(lng.toFixed(6)),
            distance: distance,
            address: addr,
          });
        };

        map.current.on('click', onMapClick);
      }

      setLoading(false);
    };

    initMap();

    // Cleanup
    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [value, disabled, onChange]);

  return (
    <div className="w-full">
      {loading && (
        <div className="flex items-center justify-center h-96 bg-gray-100 rounded-lg">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        </div>
      )}
      <div
        ref={mapContainer}
        style={{
          height: '400px',
          width: '100%',
          borderRadius: '0.5rem',
          opacity: loading ? 0 : 1,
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
      {disabled && (
        <div className="mt-2 text-xs text-gray-500 italic">
          Data terkunci - tidak dapat diubah
        </div>
      )}
    </div>
  );
};

export default MapPicker;
