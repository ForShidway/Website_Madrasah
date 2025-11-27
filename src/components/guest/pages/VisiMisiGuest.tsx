// src/components/guest/pages/VisiMisiGuest.tsx
'use client';

import { useState, useEffect } from 'react';
import { Target, List, Loader2, Eye, Rocket } from 'lucide-react';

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
          <p className="text-gray-600 font-medium">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative h-80 sm:h-96 bg-gradient-to-br from-green-600 via-green-500 to-blue-600 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl">
            <div className="inline-block bg-white/20 backdrop-blur-md px-5 py-2 rounded-full mb-6">
              <span className="text-sm font-semibold tracking-widest uppercase">Arah & Tujuan Sekolah</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 leading-tight">
              Visi & Misi
            </h1>
            <div className="h-1 w-32 bg-white/60 mx-auto mb-4 rounded-full"></div>
            <p className="text-xl sm:text-2xl text-white/90 font-light">
              MTs Puncak Alai
            </p>
          </div>
        </div>

        {/* Wave Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#f9fafb"
              fillOpacity="1"
              d="M0,32L48,42.7C96,53,192,75,288,80C384,85,480,75,576,64C672,53,768,43,864,48C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            ></path>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto space-y-10 md:space-y-12">
          
          {/* VISI Section */}
          <div className="relative">
            <div className="bg-gradient-to-br from-white to-green-50 rounded-3xl shadow-2xl overflow-hidden transform hover:scale-[1.01] transition-all duration-300">
              {/* Header */}
              <div className="relative bg-gradient-to-r from-green-600 to-green-500 px-6 sm:px-8 md:px-10 py-8">
                <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5">
                  <div className="relative">
                    <div className="absolute inset-0 bg-white/30 rounded-2xl blur-xl"></div>
                    <div className="relative bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                      <Eye className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                    </div>
                  </div>
                  <div className="text-center sm:text-left">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
                      Visi
                    </h2>
                    <p className="text-green-50 text-sm sm:text-base">
                      Pandangan dan cita-cita masa depan
                    </p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 sm:px-8 md:px-10 py-8 md:py-10">
                <div className="relative">
                  {/* Decorative Quote */}
                  <div className="absolute -top-6 -left-2 text-green-100 text-8xl font-serif leading-none select-none pointer-events-none">"</div>
                  
                  <div
                    className="visi-content relative z-10 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed"
                    dangerouslySetInnerHTML={{ 
                      __html: data?.visi || '<p class="text-gray-400 italic text-center py-12">Visi sekolah belum tersedia</p>' 
                    }}
                  />
                </div>
              </div>

              {/* Decorative Bottom Element */}
              <div className="h-2 bg-gradient-to-r from-green-600 via-green-400 to-green-600"></div>
            </div>

            {/* Floating Decoration */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-green-200 rounded-full -z-10 blur-2xl opacity-50"></div>
          </div>

          {/* MISI Section */}
          <div className="relative">
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-2xl overflow-hidden transform hover:scale-[1.01] transition-all duration-300">
              {/* Header */}
              <div className="relative bg-gradient-to-r from-blue-600 to-blue-500 px-6 sm:px-8 md:px-10 py-8">
                <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5">
                  <div className="relative">
                    <div className="absolute inset-0 bg-white/30 rounded-2xl blur-xl"></div>
                    <div className="relative bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                      <Rocket className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                    </div>
                  </div>
                  <div className="text-center sm:text-left">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
                      Misi
                    </h2>
                    <p className="text-blue-50 text-sm sm:text-base">
                      Langkah strategis untuk mewujudkan visi
                    </p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 sm:px-8 md:px-10 py-8 md:py-10">
                <div
                  className="misi-content text-gray-700 text-base sm:text-lg leading-relaxed"
                  dangerouslySetInnerHTML={{ 
                    __html: data?.misi || '<p class="text-gray-400 italic text-center py-12">Misi sekolah belum tersedia</p>' 
                  }}
                />
              </div>

              {/* Decorative Bottom Element */}
              <div className="h-2 bg-gradient-to-r from-blue-600 via-blue-400 to-blue-600"></div>
            </div>

            {/* Floating Decoration */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-200 rounded-full -z-10 blur-2xl opacity-50"></div>
          </div>

        </div>
      </div>

      {/* Global Styles */}
      <style jsx global>{`
        /* Base Typography */
        .visi-content,
        .misi-content {
          font-size: 1.125rem;
          line-height: 2;
        }

        .visi-content p,
        .misi-content p {
          margin-bottom: 1.5rem;
          text-align: justify;
        }

        .visi-content p:last-child,
        .misi-content p:last-child {
          margin-bottom: 0;
        }

        .visi-content strong,
        .misi-content strong {
          font-weight: 700;
          color: #111827;
        }

        .visi-content em,
        .misi-content em {
          font-style: italic;
          color: #374151;
        }

        /* Unordered List - Bullet Points */
        .visi-content ul,
        .misi-content ul {
          margin: 0 0 1.75rem 0;
          padding: 0;
          list-style: none;
        }

        .visi-content ul li,
        .misi-content ul li {
          position: relative;
          padding-left: 3rem;
          margin-bottom: 1.25rem;
          line-height: 1.9;
        }

        .visi-content ul li:before,
        .misi-content ul li:before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.4rem;
          width: 1.5rem;
          height: 1.5rem;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
        }

        .visi-content ul li:after,
        .misi-content ul li:after {
          content: "✓";
          position: absolute;
          left: 0.4rem;
          top: 0.3rem;
          color: white;
          font-size: 0.875rem;
          font-weight: bold;
        }

        /* Ordered List - Numbered */
        .visi-content ol,
        .misi-content ol {
          counter-reset: item;
          margin: 0 0 1.75rem 0;
          padding: 0;
          list-style: none;
        }

        .visi-content ol > li,
        .misi-content ol > li {
          display: flex;
          align-items: flex-start;
          margin-bottom: 1.5rem;
          line-height: 1.9;
        }

        .visi-content ol > li:last-child,
        .misi-content ol > li:last-child {
          margin-bottom: 0;
        }

        .visi-content ol > li:before,
        .misi-content ol > li:before {
          content: counter(item);
          counter-increment: item;
          min-width: 2.75rem;
          height: 2.75rem;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.25rem;
          margin-right: 1.25rem;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
          flex-shrink: 0;
        }

        /* Links */
        .visi-content a,
        .misi-content a {
          color: #10b981;
          text-decoration: underline;
          font-weight: 600;
          transition: color 0.2s;
        }

        .visi-content a:hover,
        .misi-content a:hover {
          color: #059669;
        }

        /* Responsive */
        @media (max-width: 640px) {
          .visi-content,
          .misi-content {
            font-size: 1rem;
            line-height: 1.8;
          }

          .visi-content ul li,
          .misi-content ul li {
            padding-left: 2.5rem;
          }

          .visi-content ul li:before,
          .misi-content ul li:before {
            width: 1.25rem;
            height: 1.25rem;
            top: 0.3rem;
          }

          .visi-content ul li:after,
          .misi-content ul li:after {
            font-size: 0.75rem;
            left: 0.35rem;
            top: 0.2rem;
          }

          .visi-content ol > li:before,
          .misi-content ol > li:before {
            min-width: 2.25rem;
            height: 2.25rem;
            font-size: 1rem;
            margin-right: 1rem;
          }
        }

        /* Animation delays */
        .delay-700 {
          animation-delay: 700ms;
        }
      `}</style>
    </div>
  );
};

export default VisiMisiGuest;