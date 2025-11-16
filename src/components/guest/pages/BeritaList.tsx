//src/components/guest/pages/BeritaList.tsx
 'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Calendar } from 'lucide-react';

interface Berita {
  id: number;
  judul: string;
  isiBerita: string;
  gambar: string;
  tanggal: string;
}

const BeritaList = () => {
  const [beritas, setBeritas] = useState<Berita[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const router = useRouter();

  // Fetch berita dari API
  useEffect(() => {
    fetchBeritas();
  }, []);

  const fetchBeritas = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/berita');
      const result = await response.json();
      
      if (result.success) {
        setBeritas(result.data);
      }
    } catch (error) {
      console.error('Error fetching beritas:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fungsi untuk strip HTML tags
  const stripHtml = (html: string) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  // Pagination
  const totalPages = Math.ceil(beritas.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBeritas = beritas.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data berita...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div 
        className="relative h-64 bg-cover bg-center"
        style={{
          backgroundImage: 'url("/images/hero-berita.jpg")',
          backgroundColor: '#4ade80'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative container mx-auto px-6 h-full flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">BERITA TERBARU</h1>
            <p className="text-xl">Tetap Update dengan Berita Terkini</p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-6 py-12">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
            BERITA TERBARU
          </h2>
          <p className="text-lg text-gray-600">
            Tetap Update dengan Berita Terkini
          </p>
        </div>

        {/* Empty State */}
        {beritas.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-gray-400 text-6xl mb-4">📰</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">Belum Ada Berita</h3>
            <p className="text-gray-500">Berita akan muncul di sini setelah admin menambahkannya</p>
          </div>
        ) : (
          <>
            {/* Grid Berita */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {currentBeritas.map((berita) => (
                <Link
                  key={berita.id}
                  href={`/berita/${berita.id}`}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  onClick={() => {
                    try {
                      console.log('[BeritaList] navigating to', `/berita/${berita.id}`);
                    } catch {}
                  }}
                >
                  {/* Gambar Berita */}
                  <div className="relative h-48 bg-green-100 overflow-hidden">
                    {berita.gambar ? (
                      <img
                        src={berita.gambar}
                        alt={berita.judul}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-green-300 text-6xl">📰</span>
                      </div>
                    )}
                  </div>

                  {/* Konten Berita */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-3 line-clamp-2 hover:text-green-600 transition-colors">
                      {berita.judul}
                    </h3>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {stripHtml(berita.isiBerita)}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(berita.tanggal).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}</span>
                      </div>
                      <span className="text-green-600 font-semibold hover:underline">
                        Baca Selengkapnya →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-3 py-2 rounded ${
                    currentPage === 1
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-gray-700 hover:bg-green-600 hover:text-white'
                  } transition-colors`}
                >
                  ←
                </button>

                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index + 1}
                    onClick={() => handlePageChange(index + 1)}
                    className={`w-10 h-10 rounded-full font-semibold ${
                      currentPage === index + 1
                        ? 'bg-green-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-green-600 hover:text-white'
                    } transition-colors`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-2 rounded ${
                    currentPage === totalPages
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-gray-700 hover:bg-green-600 hover:text-white'
                  } transition-colors`}
                >
                  →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BeritaList;