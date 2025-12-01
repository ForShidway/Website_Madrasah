//src/component/admin/pages/PengaturanPpdbAdmin

'use client';

import { useState, useEffect } from 'react';
import { Power, PowerOff, Loader2, AlertTriangle } from 'lucide-react';
import { useSession } from 'next-auth/react';

type StatusPpdb = 'DIBUKA' | 'DITUTUP';

const PengaturanPpdbAdmin = () => {
  const { data: session } = useSession();
  const [status, setStatus] = useState<StatusPpdb | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStatus();
  }, []);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/ppdb-settings');
      const data = await response.json();
      if (data.success) {
        setStatus(data.status);
      } else {
        throw new Error(data.message || 'Gagal mengambil status PPDB');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async () => {
    if (!status) return;

    const newStatus: StatusPpdb = status === 'DIBUKA' ? 'DITUTUP' : 'DIBUKA';
    const confirmation = confirm(
      `Anda yakin ingin mengubah status pendaftaran menjadi "${newStatus}"?`
    );

    if (!confirmation) return;

    setUpdating(true);
    setError(null);
    try {
      const response = await fetch('/api/ppdb-settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus(data.status);
        alert(data.message);
      } else {
        throw new Error(data.message || `Gagal mengubah status`);
      }
    } catch (err: any) {
      setError(err.message);
      alert(`Error: ${err.message}`);
    } finally {
      setUpdating(false);
    }
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <Loader2 className="w-8 h-8 animate-spin text-gray-500" />
        <p className="ml-3 text-gray-600">Memuat pengaturan...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-md">
        <div className="flex items-center">
          <AlertTriangle className="w-6 h-6 mr-3" />
          <div>
            <p className="font-bold">Terjadi Kesalahan</p>
            <p>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const isBuka = status === 'DIBUKA';

  return (
    <div className="w-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Pengaturan PPDB</h1>
        <p className="text-gray-600 mt-1">
          Aktifkan atau nonaktifkan seluruh sistem pendaftaran siswa baru.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <p className="text-lg text-gray-600">Status Pendaftaran Saat Ini:</p>
            <span
              className={`text-3xl font-bold ${
                isBuka ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {status || 'Tidak Diketahui'}
            </span>
          </div>
          
          <button
            onClick={handleToggleStatus}
            disabled={updating}
            className={`px-8 py-4 rounded-lg text-white font-semibold flex items-center space-x-3 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
              isBuka
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {updating ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : isBuka ? (
              <PowerOff className="w-6 h-6" />
            ) : (
              <Power className="w-6 h-6" />
            )}
            <span>
              {updating ? 'Menyimpan...' : isBuka ? 'Tutup Pendaftaran' : 'Buka Pendaftaran'}
            </span>
          </button>
        </div>

        <div className={`mt-6 p-4 rounded-md text-sm ${isBuka ? 'bg-green-50 text-green-800' : 'bg-yellow-50 text-yellow-800'}`}>
          {isBuka ? (
            <strong>Peringatan:</strong>
          ) : (
            <strong>Informasi:</strong>
          )}
          {isBuka
            ? ' Saat pendaftaran DIBUKA, semua halaman terkait PPDB (pendaftaran, login, dan formulir) dapat diakses oleh publik.'
            : ' Saat pendaftaran DITUTUP, semua halaman PPDB akan diblokir. Hanya admin yang dapat mengakses halaman ini.'}
        </div>
      </div>
    </div>
  );
};

export default PengaturanPpdbAdmin;
