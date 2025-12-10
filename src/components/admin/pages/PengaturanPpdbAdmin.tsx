'use client';

import { useState, useEffect } from 'react';
import { Power, PowerOff, Loader2, AlertTriangle, Save, Calendar as CalendarIcon } from 'lucide-react';

type StatusPpdb = 'DIBUKA' | 'DITUTUP';

const PengaturanPpdbAdmin = () => {
  const [status, setStatus] = useState<StatusPpdb | null>(null);
  const [tanggalMulai, setTanggalMulai] = useState<string | null>(null);
  const [tanggalSelesai, setTanggalSelesai] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [updatingDates, setUpdatingDates] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStatus();
  }, []);

  const formatDateForInput = (date: string | null | undefined) => {
    if (!date) return '';
    return new Date(date).toISOString().split('T')[0];
  };

  const fetchStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/ppdb-settings', { cache: 'no-store' });
      const data = await response.json();
      if (data.success) {
        setStatus(data.status);
        setTanggalMulai(formatDateForInput(data.tanggalMulai));
        setTanggalSelesai(formatDateForInput(data.tanggalSelesai));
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

    setUpdatingStatus(true);
    setError(null);
    try {
      const response = await fetch('/api/ppdb-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus(data.setting.status);
        alert('Status pendaftaran berhasil diubah.');
      } else {
        throw new Error(data.message || `Gagal mengubah status`);
      }
    } catch (err: any) {
      setError(err.message);
      alert(`Error: ${err.message}`);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleSaveDates = async () => {
    const confirmation = confirm('Anda yakin ingin menyimpan periode pendaftaran ini?');
    if (!confirmation) return;

    setUpdatingDates(true);
    setError(null);
    try {
      const body = {
        tanggalMulai: tanggalMulai ? new Date(tanggalMulai).toISOString() : null,
        tanggalSelesai: tanggalSelesai ? new Date(tanggalSelesai).toISOString() : null,
      };

      const response = await fetch('/api/ppdb-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (data.success) {
        setTanggalMulai(formatDateForInput(data.setting.tanggalMulai));
        setTanggalSelesai(formatDateForInput(data.setting.tanggalSelesai));
        alert('Periode pendaftaran berhasil disimpan.');
      } else {
        throw new Error(data.message || `Gagal menyimpan periode`);
      }
    } catch (err: any) {
      setError(err.message);
      alert(`Error: ${err.message}`);
    } finally {
      setUpdatingDates(false);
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
    <div className="w-full space-y-8">
      {/* Status Toggle Card */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <p className="text-lg text-gray-600">Status Pendaftaran Saat Ini:</p>
            <span className={`text-3xl font-bold ${isBuka ? 'text-green-600' : 'text-red-600'}`}>
              {status || 'Tidak Diketahui'}
            </span>
          </div>
          
          <button
            onClick={handleToggleStatus}
            disabled={updatingStatus}
            className={`px-8 py-4 rounded-lg text-white font-semibold flex items-center space-x-3 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
              isBuka ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {updatingStatus ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : isBuka ? (
              <PowerOff className="w-6 h-6" />
            ) : (
              <Power className="w-6 h-6" />
            )}
            <span>
              {updatingStatus ? 'Menyimpan...' : isBuka ? 'Tutup Pendaftaran' : 'Buka Pendaftaran'}
            </span>
          </button>
        </div>
        <div className={`mt-6 p-4 rounded-md text-sm ${isBuka ? 'bg-green-50 text-green-800' : 'bg-yellow-50 text-yellow-800'}`}>
          <strong>{isBuka ? 'Peringatan:' : 'Informasi:'}</strong>
          {isBuka
            ? ' Saat pendaftaran DIBUKA, halaman pendaftaran dapat diakses oleh publik.'
            : ' Saat pendaftaran DITUTUP, semua halaman PPDB akan diblokir.'}
        </div>
      </div>

      {/* Dates Card */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-center space-x-3 mb-6">
          <CalendarIcon className="w-8 h-8 text-indigo-600" />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Atur Periode Pendaftaran</h2>
            <p className="text-gray-600">Pendaftaran akan ditutup otomatis di luar rentang tanggal ini.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="tanggalMulai" className="block text-sm font-medium text-gray-700 mb-2">
              Tanggal Mulai Pendaftaran
            </label>
            <input
              type="date"
              id="tanggalMulai"
              value={tanggalMulai || ''}
              onChange={(e) => setTanggalMulai(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="tanggalSelesai" className="block text-sm font-medium text-gray-700 mb-2">
              Tanggal Selesai Pendaftaran
            </label>
            <input
              type="date"
              id="tanggalSelesai"
              value={tanggalSelesai || ''}
              onChange={(e) => setTanggalSelesai(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            onClick={handleSaveDates}
            disabled={updatingDates}
            className="px-8 py-3 rounded-lg text-white font-semibold flex items-center space-x-3 transition-all duration-300 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {updatingDates ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />}
            <span>{updatingDates ? 'Menyimpan...' : 'Simpan Periode'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PengaturanPpdbAdmin;
