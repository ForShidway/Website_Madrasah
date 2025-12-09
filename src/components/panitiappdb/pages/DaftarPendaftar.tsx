// src/components/panitiappdb/pages/DaftarPendaftar.tsx

'use client';

import { useState, useEffect } from 'react';
import { Users, Search, Eye, ChevronLeft, ChevronRight, Filter, FileDown } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

interface Pendaftar {
  id: number;
  noPendaftaran: string;
  namaLengkap: string;
  jenisKelamin: string;
  nisn: string;
  asalSekolah: string;
  nomorHpAktif: string;
  status: 'PENDING' | 'DITERIMA' | 'DITOLAK';
  createdAt: string;
}

interface LaporanPendaftar {
  noPendaftaran: string;
  namaLengkap: string;
  nisn: string;
  status: 'DITERIMA' | 'DITOLAK';
}

interface PaginationData {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const DaftarPendaftar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pendaftars, setPendaftars] = useState<Pendaftar[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>(() => {
    return searchParams.get('status') || 'SEMUA';
  });
  const [pagination, setPagination] = useState<PaginationData>({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0
  });

  useEffect(() => {
    fetchPendaftars();
  }, [pagination.page, filterStatus, searchTerm]);

  const fetchPendaftars = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        search: searchTerm,
        status: filterStatus !== 'SEMUA' ? filterStatus : ''
      });

      const response = await fetch(`/api/panitiappdb/pendaftar?${queryParams}`);
      const data = await response.json();

      if (data.success) {
        setPendaftars(data.data);
        setPagination(data.pagination);
      }
    } catch (error) {
      console.error('Error fetching pendaftars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch('/api/panitiappdb/laporan-pendaftar');
      if (!response.ok) {
        throw new Error(`Gagal mengambil data laporan: ${response.status} ${response.statusText}`);
      }
      const data: LaporanPendaftar[] = await response.json();

      const doc = new jsPDF('p', 'mm', 'a4');
      
      const title = "Laporan Pendaftaran Calon Siswa Baru";
      const subtitle = "Status: Diterima dan Ditolak";
      const generatedDate = `Dicetak pada: ${new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}`;

      doc.setFontSize(16);
      doc.text(title, doc.internal.pageSize.getWidth() / 2, 15, { align: 'center' });
      doc.setFontSize(12);
      doc.text(subtitle, doc.internal.pageSize.getWidth() / 2, 22, { align: 'center' });
      doc.setFontSize(10);
      doc.text(generatedDate, doc.internal.pageSize.getWidth() / 2, 29, { align: 'center' });


      const tableColumn = ["No", "No. Pendaftaran", "Nama Lengkap", "NISN", "Keterangan"];
      const tableRows: (string | number)[][] = [];

      data.forEach((pendaftar, index) => {
        const pendaftarData = [
          index + 1,
          pendaftar.noPendaftaran,
          pendaftar.namaLengkap,
          pendaftar.nisn || '-',
          pendaftar.status === 'DITERIMA' ? 'Diterima' : 'Ditolak'
        ];
        tableRows.push(pendaftarData);
      });

      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 35,
        theme: 'grid',
        headStyles: {
          fillColor: [255, 255, 255], // White background
          textColor: [0, 0, 0],       // Black text
          fontStyle: 'bold',          // Bold text
          lineColor: [0, 0, 0],         // Black border
          lineWidth: 0.1              // Border width
        },
        bodyStyles: {
          textColor: [0, 0, 0],        // Black text for body
          lineColor: [0, 0, 0],         // Black border
          lineWidth: 0.1              // Border width
        }
      });

      doc.save("Laporan_Pendaftar_Diterima_Ditolak.pdf");

    } catch (error: any) {
      console.error('Error generating PDF:', error);
      alert(error?.message || 'Terjadi kesalahan saat membuat laporan PDF.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleFilterChange = (status: string) => {
    setFilterStatus(status);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleViewDetail = (id: number) => {
    router.push(`/panitiappdb/pendaftar/${id}`);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      DITERIMA: 'bg-green-100 text-green-800 border-green-300',
      DITOLAK: 'bg-red-100 text-red-800 border-red-300'
    };
    const labels = {
      PENDING: 'Pending',
      DITERIMA: 'Diterima',
      DITOLAK: 'Ditolak'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-green-700" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Daftar Pendaftar</h1>
              <p className="text-gray-600">Kelola data calon siswa yang mendaftar</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-green-700">{pagination.total}</div>
            <div className="text-sm text-gray-600">Total Pendaftar</div>
          </div>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="md:col-span-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Cari nama atau no pendaftaran..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
            />
          </div>

          {/* Filter Status */}
          <div className="md:col-span-1 flex items-center space-x-2">
            <Filter className="text-gray-600 w-5 h-5" />
            <select
              value={filterStatus}
              onChange={(e) => handleFilterChange(e.target.value)}
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
            >
              <option value="SEMUA">Semua Status</option>
              <option value="PENDING">Pending</option>
              <option value="DITERIMA">Diterima</option>
              <option value="DITOLAK">Ditolak</option>
            </select>
          </div>
          
          {/* Download Button */}
          <div className="md:col-span-1">
            <button
              onClick={handleDownloadPdf}
              disabled={isDownloading}
              className="w-full inline-flex items-center justify-center space-x-2 bg-green-700 hover:bg-green-800 text-white px-4 py-3 rounded-lg transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <FileDown className="w-5 h-5" />
              <span>{isDownloading ? 'Memproses...' : 'Unduh Laporan PDF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
          </div>
        ) : pendaftars.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">Belum ada data pendaftar</p>
          </div>
        ) : (
          <>
            <div className="overflow-hidden">
              <table className="w-full">
                <thead className="bg-green-700 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold">No</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">No Pendaftaran</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Nama Lengkap</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Jenis Kelamin</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Asal Sekolah</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">No HP</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {pendaftars.map((pendaftar, index) => (
                    <tr key={pendaftar.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-800">
                        {(pagination.page - 1) * pagination.limit + index + 1}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">
                        {pendaftar.noPendaftaran}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        {pendaftar.namaLengkap}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {pendaftar.jenisKelamin}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {pendaftar.asalSekolah}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {pendaftar.nomorHpAktif}
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(pendaftar.status)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleViewDetail(pendaftar.id)}
                          className="inline-flex items-center space-x-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all"
                        >
                          <Eye className="w-4 h-4" />
                          <span className="text-sm">Detail</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Menampilkan {(pagination.page - 1) * pagination.limit + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} dari {pagination.total} data
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                    disabled={pagination.page === 1}
                    className="flex items-center space-x-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Sebelumnya</span>
                  </button>
                  
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: Math.min(pagination.totalPages, 5) }, (_, i) => {
                      let pageNum;
                      if (pagination.totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (pagination.page <= 3) {
                        pageNum = i + 1;
                      } else if (pagination.page >= pagination.totalPages - 2) {
                        pageNum = pagination.totalPages - 4 + i;
                      } else {
                        pageNum = pagination.page - 2 + i;
                      }
                      
                      return (
                        <button
                          key={i}
                          onClick={() => setPagination(prev => ({ ...prev, page: pageNum }))}
                          className={`px-4 py-2 rounded-lg ${
                            pagination.page === pageNum
                              ? 'bg-green-700 text-white'
                              : 'border border-gray-300 hover:bg-gray-100'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                    disabled={pagination.page === pagination.totalPages}
                    className="flex items-center space-x-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>Selanjutnya</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DaftarPendaftar;