// src/lib/schoolLocation.ts
/**
 * STATIS LOCATION - Lokasi Sekolah MTSS Puncak Alai
 * Digunakan sebagai acuan tetap untuk menghitung jarak ke rumah siswa
 */

export const SCHOOL_LOCATION = {
  name: "MTSS Puncak Alai",
  latitude: -0.264389,    // Koordinat sekolah (statis)
  longitude: 101.473801,  // Koordinat sekolah (statis)
  address: "Puncak Alai, Muara Bulian, Jambi, Indonesia",
  phoneNumber: "+62-748-xxx-xxxx"
};

/**
 * Fungsi untuk menghitung jarak antara dua koordinat (Haversine formula)
 * @param lat1 - Latitude lokasi 1
 * @param lon1 - Longitude lokasi 1
 * @param lat2 - Latitude lokasi 2
 * @param lon2 - Longitude lokasi 2
 * @returns Jarak dalam kilometer
 */
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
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
