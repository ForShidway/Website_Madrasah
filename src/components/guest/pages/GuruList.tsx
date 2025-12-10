//src/components/guest/pages/GuruList.tsx
'use client';

import { useState, useEffect } from 'react';
import { User, ChevronLeft, ChevronRight } from 'lucide-react';

interface Guru {
  id: number;
  namaLengkap: string;
  mataPelajaran: string;
  foto: string | null;
}

const GuruList = () => {
  const [gurus, setGurus] = useState<Guru[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  useEffect(() => {
    fetchGurus();
  }, []);

  const fetchGurus = async () => {
    try {
      // Fetch featured gurus terlebih dahulu (4 guru yang ditampilkan)
      const response = await fetch('/api/guru/featured');
      const data = await response.json();
      
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        // Jika ada guru featured, tampilkan itu
        setGurus(data.data);
      } else {
        // Jika tidak ada, tampilkan semua guru
        const allGurusResponse = await fetch('/api/guru');
        const allGurusData = await allGurusResponse.json();
        
        if (allGurusData.success) {
          setGurus(allGurusData.data);
        }
      }
    } catch (error) {
      console.error('Error fetching gurus:', error);
    } finally {
      setLoading(false);
    }
  };

  // Hitung total halaman
  const totalPages = Math.ceil(gurus.length / itemsPerPage);

  // Ambil data guru untuk halaman saat ini
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentGurus = gurus.slice(indexOfFirstItem, indexOfLastItem);

  // Fungsi untuk pindah halaman
  const goToPage = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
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
          {gurus.length > 0 && (
            <p className="text-gray-500 text-sm mt-2">
              Menampilkan {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, gurus.length)} dari {gurus.length} guru
            </p>
          )}
        </div>

        {/* Grid Guru */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-12">
          {currentGurus.map((guru) => (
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
                    <User className="w-24 h-24 text-blue-300" />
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

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2">
            {/* Tombol Previous */}
            <button
              onClick={goToPrevious}
              disabled={currentPage === 1}
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg font-medium transition-all ${
                currentPage === 1
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 hover:bg-green-600 hover:text-white shadow-md'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
             
            </button>

            {/* Nomor Halaman */}
            <div className="flex space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                <button
                  key={pageNumber}
                  onClick={() => goToPage(pageNumber)}
                  className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                    currentPage === pageNumber
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-green-100'
                  }`}
                >
                  {pageNumber}
                </button>
              ))}
            </div>

            {/* Tombol Next */}
            <button
              onClick={goToNext}
              disabled={currentPage === totalPages}
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg font-medium transition-all ${
                currentPage === totalPages
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 hover:bg-green-600 hover:text-white shadow-md'
              }`}
            >
              
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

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