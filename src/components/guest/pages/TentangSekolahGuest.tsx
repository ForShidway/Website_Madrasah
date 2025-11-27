// src/components/guest/pages/TentangSekolahGuest.tsx
'use client';
import { useState, useEffect } from 'react';
import { School, Loader2, Users, Award, Target, BookOpen } from 'lucide-react';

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
      {/* Hero Section dengan Gambar */}
      <div className="relative h-96 bg-gradient-to-r from-green-600 to-blue-600 overflow-hidden">
        {data?.fotoSekolah ? (
          <>
            <img
              src={data.fotoSekolah}
              alt="MTs Puncak Alai"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-blue-600/80"></div>
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-blue-600"></div>
        )}
        
        <div className="relative container mx-auto px-6 h-full flex items-center justify-center">
          <div className="text-center text-white max-w-3xl">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-4">
              <span className="text-sm font-semibold tracking-wider">PROFIL SEKOLAH</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              MTs Puncak Alai
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-light">
              Membangun Generasi Islami yang Cerdas dan Berakhlak Mulia
            </p>
          </div>
        </div>

        {/* Decorative Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#f9fafb"
              fillOpacity="1"
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            ></path>
          </svg>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="container mx-auto px-6 py-16">
        {/* Sejarah Section - TEXT WRAPPING LAYOUT */}
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-block bg-green-100 px-6 py-3 rounded-full mb-4">
                <div className="flex items-center space-x-2">
                  <School className="w-5 h-5 text-green-600" />
                  <span className="text-green-800 font-semibold">Tentang Kami</span>
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Sejarah & Profil
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-green-600 to-blue-600 mx-auto"></div>
            </div>

            {/* Content dengan Float Image (TEXT WRAPPING) */}
            <div className="relative">
              {/* Gambar Float Kiri */}
              <div className="float-left mr-8 mb-6 w-full md:w-[500px] lg:w-[600px]">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  {data?.fotoSekolah ? (
                    <img
                      src={data.fotoSekolah}
                      alt="Gedung MTs Puncak Alai"
                      className="w-full h-auto object-cover"
                    />
                  ) : (
                    <div className="w-full h-[400px] bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                      <School className="w-32 h-32 text-white/50" />
                    </div>
                  )}
                </div>
                {/* Decorative Element */}
                <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-green-200 rounded-2xl -z-10 hidden md:block"></div>
              </div>

              {/* Text Content - Akan wrap mengelilingi gambar */}
              <div
                className="tentang-content text-gray-700 text-lg leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: data?.sejarah || '<p class="text-gray-500 italic">Informasi tentang sekolah belum tersedia.</p>',
                }}
              />

              {/* Clear float */}
              <div className="clear-both"></div>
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
          margin-bottom: 1.25rem;
        }
        
        .tentang-content h1,
        .tentang-content h2,
        .tentang-content h3 {
          font-weight: 700;
          margin-top: 1.5rem;
          margin-bottom: 1rem;
          color: #1f2937;
        }
        
        .tentang-content h1 {
          font-size: 1.875rem;
        }
        
        .tentang-content h2 {
          font-size: 1.5rem;
        }
        
        .tentang-content h3 {
          font-size: 1.25rem;
        }
        
        .tentang-content ul,
        .tentang-content ol {
          margin-left: 1.5rem;
          margin-bottom: 1.25rem;
        }
        
        .tentang-content li {
          margin-bottom: 0.75rem;
        }
        
        .tentang-content strong {
          font-weight: 600;
          color: #111827;
        }
        
        .tentang-content em {
          font-style: italic;
        }
        
        .tentang-content a {
          color: #059669;
          text-decoration: underline;
        }
        
        .tentang-content a:hover {
          color: #047857;
        }
      `}</style>
    </div>
  );
};

export default TentangSekolahGuest;