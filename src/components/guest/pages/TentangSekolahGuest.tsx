// src/components/guest/pages/TentangSekolahGuest.tsx
'use client';
import { useState, useEffect } from 'react';
import { School, Loader2 } from 'lucide-react';

interface TentangData {
  sejarah: string;
  fotoSekolah: string;
}

const TentangSekolahGuest = () => {
  const [data, setData] = useState<TentangData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTentangSekolah();
  }, []);

  const fetchTentangSekolah = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/tentang-sekolah', {
        cache: 'no-store',
      });
      const result = await response.json();
      if (result.success && result.data) {
        setData({
          sejarah: result.data.sejarah || '',
          fotoSekolah: result.data.fotoSekolah || '',
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-16 h-16 animate-spin text-green-600 mx-auto mb-4" />
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div
        className="relative h-64 bg-cover bg-center"
        style={{
          backgroundImage: 'url("/images/hero-tentang-sekolah.jpg")',
          backgroundColor: '#4ade80',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative container mx-auto px-6 h-full flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">TENTANG SEKOLAH</h1>
            <p className="text-xl">MTS Puncak Alai</p>
          </div>
        </div>
      </div>
      {/* Content Section */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <div className="flex flex-col md:flex-row items-center space-y-8 md:space-y-0 md:space-x-8">
            {/* Foto Kiri */}
            <div className="w-full md:w-1/2">
              <img
                src={data?.fotoSekolah || '/images/default-sekolah.jpg'}
                alt="Foto Sekolah"
                className="w-full h-auto rounded-lg shadow-md object-cover"
              />
            </div>
            {/* Teks Kanan */}
            <div className="w-full md:w-1/2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-3 rounded-lg">
                  <School className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Tentang Kami</h2>
              </div>
              <div
                className="tentang-content text-gray-700 text-lg leading-relaxed"
                dangerouslySetInnerHTML={{ __html: data?.sejarah || '<p className="text-gray-500">Cerita sekolah belum diatur</p>' }}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Global Styles */}
      <style jsx global>{`
        .tentang-content {
          font-size: 1.125rem;
          line-height: 1.8;
        }
        .tentang-content p {
          margin-bottom: 1rem;
        }
        .tentang-content strong {
          font-weight: 600;
          color: #111827;
        }
        .tentang-content em {
          font-style: italic;
        }
      `}</style>
    </div>
  );
};

export default TentangSekolahGuest;