// src/constants/schoolLocation.ts
// LOKASI STATIS - Koordinat MTsS Puncak Alai (tidak berubah)

export const SCHOOL_LOCATION = {
  name: "MTsS Puncak Alai",
  latitude: -0.3054706340922584,
  longitude: 100.5129638217428,
  address: "Puncak Alai, Jorong Koto Laweh, Nagari Tanjuan Alam, Indonesia",
  zoom: 13
};

/**
 * Fungsi untuk menghitung jarak antara dua koordinat menggunakan Haversine Formula
 * @param lat1 Latitude rumah siswa
 * @param lon1 Longitude rumah siswa
 * @param lat2 Latitude sekolah
 * @param lon2 Longitude sekolah
 * @returns Jarak dalam kilometer
 */
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number = SCHOOL_LOCATION.latitude,
  lon2: number = SCHOOL_LOCATION.longitude
): number => {
  const R = 6371; // Radius bumi dalam km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 10) / 10; // Round ke 1 desimal
};

/**
 * Reverse geocoding sederhana (placeholder - bisa integrate dengan service seperti OpenStreetMap Nominatim)
 * @param lat Latitude
 * @param lon Longitude
 * @returns Alamat (untuk sekarang return placeholder)
 */
export const reverseGeocode = async (lat: number, lon: number): Promise<string> => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
    );
    const data = await response.json();
    return data.display_name || `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
  } catch (error) {
    console.error("Geocoding error:", error);
    return `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
  }
};
