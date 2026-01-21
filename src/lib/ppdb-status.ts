// src/lib/ppdb-status.ts

interface PpdbStatus {
  status: 'DIBUKA' | 'DITUTUP';
  tanggalMulai: string | null;
  tanggalSelesai: string | null;
}

let cachedPpdbStatus: { data: PpdbStatus, timestamp: number } | null = null;
const CACHE_TTL = 30000; // 30 detik cache

export async function getPpdbStatus(): Promise<PpdbStatus> {
  // Cek cache dulu
  if (cachedPpdbStatus && Date.now() - cachedPpdbStatus.timestamp < CACHE_TTL) {
    return cachedPpdbStatus.data;
  }

  // Jika cache expired, fetch dari API
  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 detik timeout

    const response = await fetch(`${baseUrl}/api/ppdb-public-status`, {
      method: 'GET',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store', // Pastikan fetch selalu ke server
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data: PpdbStatus = await response.json();
      
      // Update cache
      cachedPpdbStatus = {
        data: data,
        timestamp: Date.now()
      };
      
      return data;
    }
  } catch (error) {
    console.error('[getPpdbStatus]: Error fetching status:', error);
  }

  // Fallback: jika error, defaultnya adalah ditutup demi keamanan.
  // Cache lama (jika ada) tidak boleh digunakan jika fetch gagal.


  // Default safe: anggap ditutup
  return { 
    status: 'DITUTUP',
    tanggalMulai: null,
    tanggalSelesai: null,
  };
}