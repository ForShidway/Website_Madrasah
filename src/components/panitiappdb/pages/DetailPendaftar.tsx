// src/components/panitiappdb/pages/DetailPendaftar.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, User, Users, FileText, Upload, Check, X, Download } from 'lucide-react';

interface MapLocation {
  latitude: number;
  longitude: number;
  distance: number;
  address: string;
}

interface PendaftarDetail {
  id: number;
  noPendaftaran: string;
  status: 'PENDING' | 'DITERIMA' | 'DITOLAK';
  namaLengkap: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: string;
  nisn: string;
  agama: string;
  alamatLengkap: string;
  desaNagari: string;
  kecamatan: string;
  kabupatenKota: string;
  nomorHpAktif: string;
  asalSekolah: string;
  nomorIjazah: string;
  tahunLulus: string;
  jumlahSaudaraKandung: number;
  namaAyah: string;
  pekerjaanAyah: string;
  pendidikanAyah: string;
  noHpAyah: string;
  alamatAyah: string;
  namaIbu: string;
  pekerjaanIbu: string;
  pendidikanIbu: string;
  noHpIbu: string;
  alamatIbu: string;
  namaWali: string;
  pekerjaanWali: string;
  pendidikanWali: string;
  noHpWali: string;
  alamatWali: string;
  tinggalBersama: string;
  jarakRumahKeMadrasah: MapLocation | null;
  transportasiKeMadrasah: string;
  hafalanAlQuran: string;
  prestasiYangPernahDiraih: string;
  fotoIjazah: string;
  fotoSKHU: string;
  fotoAktaKelahiran: string;
  fotoKartuKeluarga: string;
  pasFoto: string;
  fotoKTPOrangTua: string;
  createdAt: string;
  user: {
    name: string;
    email: string;
  };
}

interface DetailPendaftarProps {
  id: string;
}

const DetailPendaftar = ({ id }: DetailPendaftarProps) => {
  const router = useRouter();
  const [pendaftar, setPendaftar] = useState<PendaftarDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (id) {
      fetchDetail();
    }
  }, [id]);

  const fetchDetail = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/panitiappdb/pendaftar/${id}`);
      const data = await response.json();
      
      if (data.success) {
        setPendaftar(data.data);
      } else {
        alert(data.message || 'Gagal mengambil data');
      }
    } catch (error) {
      console.error('Error fetching detail:', error);
      alert('Terjadi kesalahan saat mengambil data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (newStatus: 'DITERIMA' | 'DITOLAK') => {
    if (!confirm(`Apakah Anda yakin ingin ${newStatus === 'DITERIMA' ? 'menerima' : 'menolak'} pendaftar ini?`)) {
      return;
    }

    try {
      setProcessing(true);
      const response = await fetch(`/api/panitiappdb/pendaftar/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      const data = await response.json();
      
      if (data.success) {
        alert(`Status berhasil diubah menjadi ${newStatus}`);
        fetchDetail(); // Refresh data
      } else {
        alert(data.message || 'Gagal mengubah status');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Terjadi kesalahan saat mengubah status');
    } finally {
      setProcessing(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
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
      <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  // FUNGSI handleViewDocument DIHAPUS KARENA TIDAK DIPERLUKAN LAGI
  // Kita akan menggunakan <a> tag langsung di JSX

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-700"></div>
      </div>
    );
  }

  if (!pendaftar) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Data tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <button
          onClick={() => router.back()}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali</span>
        </button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{pendaftar.namaLengkap}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>No. Pendaftaran: <strong>{pendaftar.noPendaftaran}</strong></span>
              <span>•</span>
              <span>Tanggal Daftar: {formatDate(pendaftar.createdAt)}</span>
              <span>•</span>
              <span>Email: {pendaftar.user?.email}</span>
            </div>
          </div>
          <div>
            {getStatusBadge(pendaftar.status)}
          </div>
        </div>

        {/* Action Buttons */}
        {pendaftar.status === 'PENDING' && (
          <div className="flex items-center space-x-3 mt-6">
            <button
              onClick={() => handleUpdateStatus('DITERIMA')}
              disabled={processing}
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-all disabled:opacity-50"
            >
              <Check className="w-5 h-5" />
              <span>Terima Pendaftar</span>
            </button>
            <button
              onClick={() => handleUpdateStatus('DITOLAK')}
              disabled={processing}
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-all disabled:opacity-50"
            >
              <X className="w-5 h-5" />
              <span>Tolak Pendaftar</span>
            </button>
          </div>
        )}
      </div>

      {/* Data Siswa */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <User className="w-6 h-6 text-green-700" />
          <h2 className="text-xl font-bold text-gray-800">Data Calon Peserta Didik</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Nama Lengkap</label>
            <p className="text-gray-800">{pendaftar.namaLengkap}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Jenis Kelamin</label>
            <p className="text-gray-800">{pendaftar.jenisKelamin}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Tempat Lahir</label>
            <p className="text-gray-800">{pendaftar.tempatLahir}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Tanggal Lahir</label>
            <p className="text-gray-800">{formatDate(pendaftar.tanggalLahir)}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">NISN</label>
            <p className="text-gray-800">{pendaftar.nisn || '-'}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Agama</label>
            <p className="text-gray-800">{pendaftar.agama}</p>
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-gray-600">Alamat Lengkap</label>
            <p className="text-gray-800">{pendaftar.alamatLengkap}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Desa/Nagari</label>
            <p className="text-gray-800">{pendaftar.desaNagari}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Kecamatan</label>
            <p className="text-gray-800">{pendaftar.kecamatan}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Kabupaten/Kota</label>
            <p className="text-gray-800">{pendaftar.kabupatenKota}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">No HP Aktif</label>
            <p className="text-gray-800">{pendaftar.nomorHpAktif}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Asal Sekolah</label>
            <p className="text-gray-800">{pendaftar.asalSekolah}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Nomor Ijazah</label>
            <p className="text-gray-800">{pendaftar.nomorIjazah || '-'}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Tahun Lulus</label>
            <p className="text-gray-800">{pendaftar.tahunLulus}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Jumlah Saudara Kandung</label>
            <p className="text-gray-800">{pendaftar.jumlahSaudaraKandung || 0}</p>
          </div>
        </div>
      </div>

      {/* Data Orang Tua */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center space-x-2 mb-6">
          <Users className="w-6 h-6 text-green-700" />
          <h2 className="text-xl font-bold text-gray-800">Data Orang Tua / Wali</h2>
        </div>

        {/* Data Ayah */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Data Ayah</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
            <div>
              <label className="text-sm font-medium text-gray-600">Nama Lengkap</label>
              <p className="text-gray-800">{pendaftar.namaAyah || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Pekerjaan</label>
              <p className="text-gray-800">{pendaftar.pekerjaanAyah || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Pendidikan Terakhir</label>
              <p className="text-gray-800">{pendaftar.pendidikanAyah || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">No HP</label>
              <p className="text-gray-800">{pendaftar.noHpAyah || '-'}</p>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-600">Alamat</label>
              <p className="text-gray-800">{pendaftar.alamatAyah || '-'}</p>
            </div>
          </div>
        </div>

        {/* Data Ibu */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Data Ibu</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
            <div>
              <label className="text-sm font-medium text-gray-600">Nama Lengkap</label>
              <p className="text-gray-800">{pendaftar.namaIbu || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Pekerjaan</label>
              <p className="text-gray-800">{pendaftar.pekerjaanIbu || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Pendidikan Terakhir</label>
              <p className="text-gray-800">{pendaftar.pendidikanIbu || '-'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">No HP</label>
              <p className="text-gray-800">{pendaftar.noHpIbu || '-'}</p>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-600">Alamat</label>
              <p className="text-gray-800">{pendaftar.alamatIbu || '-'}</p>
            </div>
          </div>
        </div>

        {/* Data Wali */}
        {pendaftar.namaWali && (
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Data Wali</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
              <div>
                <label className="text-sm font-medium text-gray-600">Nama Lengkap</label>
                <p className="text-gray-800">{pendaftar.namaWali}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Pekerjaan</label>
                <p className="text-gray-800">{pendaftar.pekerjaanWali || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Pendidikan Terakhir</label>
                <p className="text-gray-800">{pendaftar.pendidikanWali || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">No HP</label>
                <p className="text-gray-800">{pendaftar.noHpWali || '-'}</p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-600">Alamat</label>
                <p className="text-gray-800">{pendaftar.alamatWali || '-'}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Data Tambahan */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <FileText className="w-6 h-6 text-green-700" />
          <h2 className="text-xl font-bold text-gray-800">Data Tambahan</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Tinggal Bersama</label>
            <p className="text-gray-800">{pendaftar.tinggalBersama || '-'}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Jarak Rumah Ke Madrasah</label>
            {pendaftar.jarakRumahKeMadrasah ? (
              <div className='text-gray-800'>
                <p><span className='font-semibold'>{pendaftar.jarakRumahKeMadrasah.distance} km</span> dari sekolah.</p>
                <p className='text-xs text-gray-500'>Alamat: {pendaftar.jarakRumahKeMadrasah.address}</p>
              </div>
            ) : (
              <p className="text-gray-800">-</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Transportasi Ke Madrasah</label>
            <p className="text-gray-800">{pendaftar.transportasiKeMadrasah || '-'}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Hafalan Al-Quran</label>
            <p className="text-gray-800">{pendaftar.hafalanAlQuran || '-'}</p>
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-gray-600">Prestasi yang Pernah Diraih</label>
            <p className="text-gray-800">{pendaftar.prestasiYangPernahDiraih || '-'}</p>
          </div>
        </div>
      </div>

      {/* Dokumen */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Upload className="w-6 h-6 text-green-700" />
          <h2 className="text-xl font-bold text-gray-800">Dokumen yang Dilampirkan</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: 'Ijazah SD/MI', file: pendaftar.fotoIjazah },
            { label: 'SKHU/SKL', file: pendaftar.fotoSKHU },
            { label: 'Akta Kelahiran', file: pendaftar.fotoAktaKelahiran },
            { label: 'Kartu Keluarga', file: pendaftar.fotoKartuKeluarga },
            { label: 'Pas Foto', file: pendaftar.pasFoto },
            { label: 'KTP Orang Tua', file: pendaftar.fotoKTPOrangTua }
          ].map((doc, index) => (
            <div key={index} className="border-2 border-gray-200 rounded-lg p-4">
              <h3 className="font-medium text-gray-800 mb-2">{doc.label}</h3>
              {doc.file ? (
                // PERUBAHAN: Gunakan <a> tag yang menunjuk ke API download
                <a
                  href={`/api/panitiappdb/dokumen/${doc.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all w-full"
                >
                  <Download className="w-4 h-4" />
                  <span className="text-sm">Unduh Dokumen</span>
                </a>
              ) : (
                <p className="text-sm text-gray-500 text-center py-2">Belum diunggah</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetailPendaftar;