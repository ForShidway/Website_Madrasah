// src/components/guest/pages/VisiMisiGuest.tsx
'use client';

import { useState, useEffect } from 'react';
import { Target, List, Loader2 } from 'lucide-react';

interface VisiMisiData {
  visi: string;
  misi: string;
}

const VisiMisiGuest = () => {
  const [data, setData] = useState<VisiMisiData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVisiMisi();
  }, []);

  const fetchVisiMisi = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/visi-misi', {
        cache: 'no-store',
      });

      const result = await response.json();

      if (result.success && result.data) {
        setData({
          visi: result.data.visi || '',
          misi: result.data.misi || '',
        });
      }
    } catch (error) {
      console.error('Error fetching visi misi:', error);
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
          backgroundImage: 'url("/images/hero-visi-misi.jpg")',
          backgroundColor: '#4ade80',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative container mx-auto px-6 h-full flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">VISI & MISI</h1>
            <p className="text-xl">MTS Puncak Alai</p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Visi */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-green-100 p-3 rounded-lg">
                <Target className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Visi</h2>
            </div>
            <div
              className="visi-content text-gray-700 text-lg leading-relaxed"
              dangerouslySetInnerHTML={{ __html: data?.visi || '<p className="text-gray-500">Visi belum diatur</p>' }}
            />
          </div>

          {/* Misi */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-green-100 p-3 rounded-lg">
                <List className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Misi</h2>
            </div>
            <div
              className="misi-content text-gray-700 text-lg leading-relaxed"
              dangerouslySetInnerHTML={{ __html: data?.misi || '<p className="text-gray-500">Misi belum diatur</p>' }}
            />
          </div>
        </div>
      </div>

      {/* Global Styles */}
      <style jsx global>{`
        .visi-content,
        .misi-content {
          font-size: 1.125rem;
          line-height: 1.8;
        }

        .visi-content p,
        .misi-content p {
          margin-bottom: 1rem;
        }

        .visi-content strong,
        .misi-content strong {
          font-weight: 600;
          color: #111827;
        }

        .visi-content em,
        .misi-content em {
          font-style: italic;
        }

        .visi-content ul,
        .visi-content ol,
        .misi-content ul,
        .misi-content ol {
          margin-left: 2rem;
          margin-bottom: 1rem;
        }

        .visi-content li,
        .misi-content li {
          margin-bottom: 0.5rem;
        }

        .misi-content ol {
          counter-reset: item;
        }

        .misi-content ol > li {
          display: block;
          position: relative;
          padding-left: 3rem;
        }

        .misi-content ol > li:before {
          content: counter(item);
          counter-increment: item;
          position: absolute;
          left: 0;
          top: 0;
          width: 2rem;
          height: 2rem;
          background-color: #10b981;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 1.125rem;
        }
      `}</style>
    </div>
  );
};

export default VisiMisiGuest;