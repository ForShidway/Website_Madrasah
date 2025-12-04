// src/lib/ppdb-status.ts

let cachedPpdbStatus: { status: 'DIBUKA' | 'DITUTUP', timestamp: number } | null = null;
const CACHE_TTL = 30000; // 30 detik cache

export async function getPpdbStatus(): Promise<'DIBUKA' | 'DITUTUP'> {
  // Cek cache dulu
  if (cachedPpdbStatus && Date.now() - cachedPpdbStatus.timestamp < CACHE_TTL) {
    return cachedPpdbStatus.status;
  }

  // Jika cache expired, fetch dari API
  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 detik timeout

    const response = await fetch(`${baseUrl}/api/ppdb-settings`, {
      method: 'GET',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store', // Pastikan fetch selalu ke server
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      
      // Update cache
      cachedPpdbStatus = {
        status: data.status,
        timestamp: Date.now()
      };
      
      return data.status;
    }
  } catch (error) {
    console.error('[getPpdbStatus]: Error fetching status:', error);
  }

  // Fallback: jika error, gunakan cache lama atau default
  if (cachedPpdbStatus) {
    return cachedPpdbStatus.status;
  }

  return 'DITUTUP'; // Default safe: anggap ditutup
}