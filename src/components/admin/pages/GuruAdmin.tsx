'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Guru {
  id: number;
  namaLengkap: string;
  mataPelajaran: string;
  foto: string | null;
  createdAt?: string;
}

const ITEMS_PER_PAGE = 10;

const GuruAdmin = () => {
  const router = useRouter();
  const [gurus, setGurus] = useState<Guru[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchGurus();
  }, []);

  const fetchGurus = async () => {
    try {
      const response = await fetch('/api/guru');
      const data = await response.json();
      
      if (data.success) {
        // Urutkan dari terbaru (desc) berdasarkan createdAt atau ID
        const sorted = [...data.data].sort((a, b) => {
          if (a.createdAt && b.createdAt) {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          }
          return b.id - a.id;
        });
        setGurus(sorted);
        setCurrentPage(1);
      }
    } catch (error) {
      console.error('Error fetching gurus:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTambahGuru = () => {
    router.push('/admin/guru/tambah');
  };

  const handleEditGuru = (id: number) => {
    router.push(`/admin/guru/edit/${id}`);
  };

  const handleHapusGuru = async (id: number) => {
    if (confirm('Yakin ingin menghapus guru ini?')) {
      try {
        const response = await fetch(`/api/guru/${id}`, {
          method: 'DELETE',
        });

        const data = await response.json();

        if (data.success) {
          alert('Guru berhasil dihapus!');
          fetchGurus();
        } else {
          alert('Gagal menghapus guru: ' + data.message);
        }
      } catch (error) {
        console.error('Error deleting guru:', error);
        alert('Terjadi kesalahan saat menghapus guru');
      }
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(gurus.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedGurus = gurus.slice(startIndex, endIndex);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Manajemen Guru</h1>
          <p className="text-gray-600 mt-1">Kelola data guru dan tenaga pengajar</p>
        </div>
        <button
          onClick={handleTambahGuru}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Tambah Guru</span>
        </button>
      </div>

      {/* Tabel Guru */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                  No
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Foto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nama Lengkap
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mata Pelajaran
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedGurus.map((guru, index) => (
                <tr key={guru.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {startIndex + index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {guru.foto ? (
                      <img 
                        src={guru.foto} 
                        alt={guru.namaLengkap}
                        className="w-16 h-16 object-cover rounded-full"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-gray-400" />
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{guru.namaLengkap}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      {guru.mataPelajaran}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEditGuru(guru.id)}
                      className="text-blue-600 hover:text-blue-900 inline-flex items-center space-x-1"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleHapusGuru(guru.id)}
                      className="text-red-600 hover:text-red-900 inline-flex items-center space-x-1"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Hapus</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {gurus.length === 0 && (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Belum ada data guru</p>
            <p className="text-gray-400 text-sm">Klik tombol "Tambah Guru" untuk menambahkan guru baru</p>
          </div>
        )}

        {/* Pagination */}
        {gurus.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Menampilkan <span className="font-medium">{startIndex + 1}</span> hingga{' '}
              <span className="font-medium">{Math.min(endIndex, gurus.length)}</span> dari{' '}
              <span className="font-medium">{gurus.length}</span> guru
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Halaman Sebelumnya"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>

              <div className="flex items-center space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === page
                        ? 'bg-green-600 text-white'
                        : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Halaman Selanjutnya"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuruAdmin;