//src/components/guest/pages/GuruList.tsx
'use client';

import { useState, useEffect } from 'react';

interface Guru {
  id: number;
  namaLengkap: string;
  mataPelajaran: string;
  foto: string | null;
}

const GuruList = () => {
  const [gurus, setGurus] = useState<Guru[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGurus();
  }, []);

  const fetchGurus = async () => {
    try {
      const response = await fetch('/api/guru');
      const data = await response.json();
      
      if (data.success) {
        setGurus(data.data);
      }
    } catch (error) {
      console.error('Error fetching gurus:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data guru...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Daftar Guru</h1>
          <p className="text-gray-600 text-lg">Tenaga Pengajar MTsS Puncak Alai</p>
        </div>

        {/* Grid Guru */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {gurus.map((guru) => (
            <div
              key={guru.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Foto Guru */}
              <div className="relative h-64 bg-gradient-to-br from-blue-100 to-blue-50 overflow-hidden">
                {guru.foto ? (
                  <img
                    src={guru.foto}
                    alt={guru.namaLengkap}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-blue-200 flex items-center justify-center">
                      <span className="text-6xl">❓</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Info Guru */}
              <div className="p-4 text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {guru.namaLengkap}
                </h3>
                <p className="text-sm text-cyan-600 font-medium">
                  {guru.mataPelajaran}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {gurus.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Belum ada data guru.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuruList;