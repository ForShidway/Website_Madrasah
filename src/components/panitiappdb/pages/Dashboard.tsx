//src/components/panitiappdb/pages/Dashboard.tsx

'use client';

import { useState, useEffect } from 'react';
import { Users, UserCheck, UserX, Clock, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface StatistikData {
  totalPendaftar: number;
  pending: number;
  diterima: number;
  ditolak: number;
  pendaftarBaru: number;
}

const Dashboard = () => {
  const router = useRouter();
  const [statistik, setStatistik] = useState<StatistikData>({
    totalPendaftar: 0,
    pending: 0,
    diterima: 0,
    ditolak: 0,
    pendaftarBaru: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistik();
  }, []);

  const fetchStatistik = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/panitiappdb/statistik');
      const data = await response.json();
      
      if (data.success) {
        setStatistik(data.data);
      }
    } catch (error) {
      console.error('Error fetching statistik:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ 
    title, 
    value, 
    icon, 
    color, 
    bgColor,
    onClick 
  }: { 
    title: string; 
    value: number; 
    icon: React.ReactNode; 
    color: string; 
    bgColor: string;
    onClick?: () => void;
  }) => (
    <div 
      onClick={onClick}
      className={`${bgColor} rounded-lg p-6 shadow-sm ${onClick ? 'cursor-pointer hover:shadow-md transition-all' : ''}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`${color} w-12 h-12 rounded-lg flex items-center justify-center`}>
          {icon}
        </div>
        <div className="text-right">
          <div className={`text-3xl font-bold ${color.replace('bg-', 'text-')}`}>
            {value}
          </div>
        </div>
      </div>
      <h3 className="text-gray-600 font-medium">{title}</h3>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-700"></div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Dashboard Panitia PPDB
        </h1>
        <p className="text-gray-600">
          Selamat datang! Berikut adalah ringkasan data pendaftaran calon siswa baru.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Pendaftar"
          value={statistik.totalPendaftar}
          icon={<Users className="w-6 h-6 text-white" />}
          color="bg-blue-600"
          bgColor="bg-white"
          onClick={() => router.push('/panitiappdb/pendaftar')}
        />

        <StatCard
          title="Menunggu Verifikasi"
          value={statistik.pending}
          icon={<Clock className="w-6 h-6 text-white" />}
          color="bg-yellow-600"
          bgColor="bg-white"
          onClick={() => router.push('/panitiappdb/pendaftar?status=PENDING')}
        />

        <StatCard
          title="Diterima"
          value={statistik.diterima}
          icon={<UserCheck className="w-6 h-6 text-white" />}
          color="bg-green-600"
          bgColor="bg-white"
          onClick={() => router.push('/panitiappdb/pendaftar/diterima')}
        />

        <StatCard
          title="Ditolak"
          value={statistik.ditolak}
          icon={<UserX className="w-6 h-6 text-white" />}
          color="bg-red-600"
          bgColor="bg-white"
          onClick={() => router.push('/panitiappdb/pendaftar/ditolak')}
        />
      </div>

      {/* Info Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pendaftar Baru */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Pendaftar Baru (7 Hari Terakhir)</h2>
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-4xl font-bold text-green-700 mb-2">
            {statistik.pendaftarBaru}
          </div>
          <p className="text-gray-600">
            Calon siswa yang mendaftar dalam 7 hari terakhir
          </p>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Aksi Cepat</h2>
          <div className="space-y-3">
            <button
              onClick={() => router.push('/panitiappdb/pendaftar')}
              className="w-full flex items-center justify-between bg-green-700 hover:bg-green-800 text-white px-4 py-3 rounded-lg transition-all"
            >
              <span className="font-medium">Lihat Semua Pendaftar</span>
              <Users className="w-5 h-5" />
            </button>
            <button
              onClick={() => router.push('/panitiappdb/pendaftar?status=PENDING')}
              className="w-full flex items-center justify-between bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-3 rounded-lg transition-all"
            >
              <span className="font-medium">Verifikasi Pendaftar</span>
              <Clock className="w-5 h-5" />
            </button>
            <button
              onClick={() => router.push('/panitiappdb/statistik')}
              className="w-full flex items-center justify-between bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition-all"
            >
              <span className="font-medium">Lihat Statistik Lengkap</span>
              <TrendingUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Info Tips */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mt-6">
        <h3 className="font-semibold text-green-800 mb-2">💡 Tips Pengelolaan</h3>
        <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
          <li>Lakukan verifikasi pendaftar secara berkala untuk mempercepat proses</li>
          <li>Periksa kelengkapan dokumen sebelum menerima atau menolak pendaftar</li>
          <li>Gunakan fitur filter dan pencarian untuk memudahkan pengelolaan data</li>
          <li>Export data statistik secara rutin untuk keperluan pelaporan</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;