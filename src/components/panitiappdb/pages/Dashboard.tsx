'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users, UserCheck, UserX, Clock, Calendar, Download,
  BarChart3, FileText, Activity, Award, ArrowRight, RefreshCw, TrendingUp
} from 'lucide-react';
import { motion } from 'framer-motion';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

interface StatistikData {
  totalPendaftar: number;
  pending: number;
  diterima: number;
  ditolak: number;
  pendaftarBaru: number;
}

interface LaporanPendaftar {
  noPendaftaran: string;
  namaLengkap: string;
  nisn: string;
  status: 'DITERIMA' | 'DITOLAK';
}

export default function DashboardPanitia() {
  const router = useRouter();
  const [statistik, setStatistik] = useState<StatistikData>({
    totalPendaftar: 0,
    pending: 0,
    diterima: 0,
    ditolak: 0,
    pendaftarBaru: 0
  });
  const [loading, setLoading] = useState(true);
  const [ppdbStatus, setPpdbStatus] = useState<'DIBUKA' | 'DITUTUP'>('DITUTUP');
  const [refreshing, setRefreshing] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/panitiappdb/dashboard', {
        cache: 'no-store'
      });
      const result = await res.json();

      if (result.success) {
        setStatistik({
          totalPendaftar: result.data.totalPendaftar,
          pending: result.data.pending,
          diterima: result.data.diterima,
          ditolak: result.data.ditolak,
          pendaftarBaru: result.data.pendaftarBaru,
        });
        setPpdbStatus(result.data.ppdbStatus);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setTimeout(() => setRefreshing(false), 800);
  };

  const handleDownloadResults = async () => {
    setDownloading(true);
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
          fillColor: [255, 255, 255],
          textColor: [0, 0, 0],
          fontStyle: 'bold',
          lineColor: [0, 0, 0],
          lineWidth: 0.1
        },
        bodyStyles: {
          textColor: [0, 0, 0],
          lineColor: [0, 0, 0],
          lineWidth: 0.1
        }
      });

      doc.save("Laporan_Pendaftar_Diterima_Ditolak.pdf");

    } catch (error: any) {
      console.error('Error generating PDF:', error);
      alert(error?.message || 'Terjadi kesalahan saat membuat laporan PDF.');
    } finally {
      setDownloading(false);
    }
  };

  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-20 w-20 border-8 border-emerald-600 border-t-transparent"></div>
          <p className="mt-8 text-2xl font-bold text-emerald-800">Memuat Dashboard Panitia...</p>
          <p className="text-emerald-600 mt-2">Sedang mengambil data terbaru</p>
        </div>
      </div>
    );
  }

  const total = statistik.totalPendaftar || 1;
  const acceptedPercent = Math.round((statistik.diterima / total) * 100);
  const pendingPercent = Math.round((statistik.pending / total) * 100);
  const rejectedPercent = Math.round((statistik.ditolak / total) * 100);

  const quickActions = [
    { label: 'Lihat Semua Pendaftar', path: '/panitiappdb/pendaftar', icon: Users, color: 'from-blue-500 to-cyan-600' },
    { label: 'Verifikasi Pendaftar', path: '/panitiappdb/pendaftar?status=PENDING', icon: Clock, color: 'from-amber-500 to-orange-600' },
    { label: 'Pendaftar Diterima', path: '/panitiappdb/pendaftar?status=DITERIMA', icon: UserCheck, color: 'from-emerald-500 to-green-600' },
    { label: 'Pendaftar Ditolak', path: '/panitiappdb/pendaftar?status=DITOLAK', icon: UserX, color: 'from-red-500 to-rose-600' },
  ];

  return (
    <div className="space-y-10 pb-16">

      {/* HERO — 100% MATCH DENGAN DASHBOARD CALON SISWA */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 rounded-2xl p-8 mb-10 text-white overflow-hidden relative shadow-xl"
      >
        {/* Background Blur Circles */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Kiri: Icon + Teks */}
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Selamat Datang, Panitia!</h1>
              <p className="text-green-100 text-lg mt-1">
                MTsS Puncak Alai • PPDB 2025/2026
              </p>
            </div>
          </div>

          {/* Kanan: Status + Refresh */}
          <div className="flex flex-wrap items-center gap-4">
            <span className={`px-6 py-3 rounded-full text-lg font-medium backdrop-blur-sm ${
              ppdbStatus === 'DIBUKA' 
                ? 'bg-white/20 text-white' 
                : 'bg-red-500/30 text-red-100'
            }`}>
              {ppdbStatus === 'DIBUKA' ? 'Pendaftaran Dibuka' : 'Pendaftaran Ditutup'}
            </span>

            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 px-5 py-3 bg-white/20 hover:bg-white/30 rounded-xl backdrop-blur transition-all font-medium"
            >
              <RefreshCw className="w-5 h-5" />
              Refresh Data
            </button>
          </div>
        </div>

        <p className="text-green-50 max-w-4xl mt-5 text-lg leading-relaxed">
          Pantau dan kelola seluruh proses pendaftaran calon siswa baru dengan mudah. 
          Semua data real-time, akurat, dan siap diekspor kapan saja.
        </p>
      </motion.section>

      {/* 4 Kartu Statistik Utama */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Total Pendaftar', value: statistik.totalPendaftar, icon: Users, color: 'from-blue-500 to-cyan-600', path: '/panitiappdb/pendaftar' },
          { title: 'Menunggu Verifikasi', value: statistik.pending, icon: Clock, color: 'from-amber-500 to-orange-600', path: '/panitiappdb/pendaftar?status=PENDING' },
          { title: 'Diterima', value: statistik.diterima, icon: UserCheck, color: 'from-emerald-500 to-green-600', path: '/panitiappdb/pendaftar/diterima' },
          { title: 'Ditolak', value: statistik.ditolak, icon: UserX, color: 'from-red-500 to-rose-600', path: '/panitiappdb/pendaftar/ditolak' },
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              onClick={() => router.push(item.path)}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-7 cursor-pointer group transition-all duration-300"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-5 shadow-md`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-4xl font-bold text-gray-800">{item.value.toLocaleString('id-ID')}</h3>
              <p className="text-gray-600 font-medium mt-2">{item.title}</p>
              <p className="text-sm text-gray-500 mt-4 flex items-center gap-1">
                Lihat detail <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content: Aksi Cepat + Progress + Sidebar */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Kolom Kiri & Tengah */}
        <div className="lg:col-span-2 space-y-8">

          {/* Aksi Cepat */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <FileText className="w-8 h-8 text-emerald-600" />
              Aksi Cepat
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {quickActions.map((action, i) => {
                const Icon = action.icon;
                return (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => router.push(action.path)}
                    className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200 hover:shadow-xl cursor-pointer transition-all duration-300"
                  >
                    <div className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <p className="font-bold text-gray-800 text-lg group-hover:text-gray-900">{action.label}</p>
                    <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
                      Buka halaman <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Progress Ring */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-emerald-600" />
              Progress Pendaftaran
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { label: 'Diterima', value: acceptedPercent, color: '#10b981' },
                { label: 'Pending', value: pendingPercent, color: '#f59e0b' },
                { label: 'Ditolak', value: rejectedPercent, color: '#ef4444' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="relative w-40 h-40 mx-auto">
                    <svg className="w-40 h-40 transform -rotate-90">
                      <circle cx="80" cy="80" r="70" stroke="#e5e7eb" strokeWidth="14" fill="none" />
                      <circle
                        cx="80" cy="80" r="70"
                        stroke={item.color}
                        strokeWidth="14"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 70 * (item.value / 100)} ${2 * Math.PI * 70}`}
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div>
                        <p className="text-4xl font-bold text-gray-800">{item.value}%</p>
                        <p className="text-sm text-gray-600 mt-1">{item.label}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar Kanan */}
        <div className="space-y-6">
          {/* Aktivitas Hari Ini */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-emerald-600 to-green-700 rounded-3xl shadow-2xl p-8 text-white"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Aktivitas Hari Ini</h3>
              <Activity className="w-8 h-8 text-yellow-300" />
            </div>
            <div className="text-6xl font-bold mb-3">+{statistik.pendaftarBaru}</div>
            <p className="text-green-100 text-lg mb-6">Pendaftar baru hari ini</p>
            <div className="text-sm text-green-100 opacity-90">
              <p>Pendaftaran terakhir:</p>
              <p className="font-semibold">Beberapa menit lalu</p>
            </div>
          </motion.div>

          {/* Tips Verifikasi */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-xl border-2 border-blue-200 p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-10 h-10 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Tips Verifikasi</h3>
            </div>
            <ul className="space-y-4 text-gray-700">
              {[
                'Periksa kelengkapan dokumen dengan teliti',
                'Pastikan data sesuai akta & kartu keluarga',
                'Berikan keputusan yang adil & transparan',
                'Catat alasan penolakan jika diperlukan'
              ].map((tip, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Export Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDownloadResults}
            disabled={downloading}
            className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white font-bold py-6 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center gap-4 text-lg disabled:opacity-70 disabled:cursor-not-allowed h-24"
          >
            <Download className="w-7 h-7" />
            {downloading ? 'Mengunduh...' : 'Unduh Hasil PPDB'}
          </motion.button>
        </div>
      </div>
    </div>
  );
}