// src/components/calonsiswa/pages/Dashboard.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  User, Users, FileText, Upload, CheckCircle, AlertCircle, Clock, ArrowRight,
  GraduationCap, Calendar, Phone, Mail, MapPin, TrendingUp, Info, Award, Edit, ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useSession } from 'next-auth/react';
import Link from 'next/link';

// Helper: baca data dari localStorage dengan aman
const getStoredData = (key: string, fallback: any) => {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

// Interface untuk data siswa
interface FormData {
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
  jumlahSaudaraKandung: string;
}

interface DataOrangTua {
  ayah: {
    namaLengkap: string;
    pekerjaan: string;
    pendidikanTerakhir: string;
    noHp: string;
    alamatLengkap: string;
  };
  ibu: {
    namaLengkap: string;
    pekerjaan: string;
    pendidikanTerakhir: string;
    noHp: string;
    alamatLengkap: string;
  };
  wali: {
    namaLengkap: string;
    pekerjaan: string;
    pendidikanTerakhir: string;
    noHp: string;
    alamatLengkap: string;
  };
}

interface DataTambahan {
  tinggalBersama: string;
  jarakRumahKeMadrasah: string;
  transportasiKeMadrasah: string;
  hafalanAlQuran: string;
  prestasiYangPernahDiraih: string;
}

interface DokumenData {
  ijazahSD: { fileName: string };
  skhu: { fileName: string };
  aktaKelahiran: { fileName: string };
  kartuKeluarga: { fileName: string };
  pasFoto: { fileName: string };
  ktpOrangTua: { fileName: string };
  pernyataanSetuju: boolean;
}

export default function DashboardCalonSiswa() {
  const router = useRouter();
  const { data: session } = useSession();
  const [ppdbStatus, setPpdbStatus] = useState<'DIBUKA' | 'DITUTUP' | null>(null);
  const [loading, setLoading] = useState(true);

  // Data dari localStorage
  const dataSiswa = getStoredData('dataSiswa', null) as FormData | null;
  const dataOrangTua = getStoredData('dataOrangTua', null) as DataOrangTua | null;
  const dataTambahan = getStoredData('dataTambahan', null) as DataTambahan | null;
  const dataDokumen = getStoredData('dataDokumen', null) as DokumenData | null;

  // Hitung progress (4 langkah utama)
  const progressSteps = [
    { key: 'dataSiswa', label: 'Data Siswa', path: '/calonsiswa/data-siswa' },
    { key: 'dataOrangTua', label: 'Data Orang Tua', path: '/calonsiswa/data-orang-tua' },
    { key: 'dataTambahan', label: 'Data Tambahan', path: '/calonsiswa/data-tambahan' },
    { key: 'dokumen', label: 'Dokumen', path: '/calonsiswa/dokumen' },
  ];

  const completedSteps = progressSteps.filter(step => {
    if (step.key === 'dokumen') {
      return dataDokumen && Object.values(dataDokumen).some((v: any) => v?.fileName);
    }
    return !!getStoredData(step.key, null);
  }).length;

  const progressPercent = (completedSteps / progressSteps.length) * 100;

  // Fungsi untuk mendapatkan persentase kelengkapan
  const getCompletionPercentage = () => {
    return Math.round(progressPercent);
  };

  // Fungsi untuk mendapatkan warna progress bar
  const getProgressColor = () => {
    const percentage = getCompletionPercentage();
    if (percentage === 100) return 'bg-green-500';
    if (percentage >= 75) return 'bg-blue-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // Status pengisian
  const getStatus = (filled: boolean) => filled ? 'Selesai' : 'Belum Diisi';

  const getStatusColor = (filled: boolean) => 
    filled ? 'text-green-600 bg-green-50' : 'text-amber-600 bg-amber-50';

  const getIcon = (filled: boolean) => 
    filled ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />;

  // Cek apakah semua data sudah lengkap
  const isComplete = progressPercent === 100;

  useEffect(() => {
    // Fetch PPDB status
    const fetchStatus = async () => {
      try {
        const res = await fetch('/api/ppdb-settings');
        const data = await res.json();
        if (data.success) {
          setPpdbStatus(data.status);
        } else {
          setPpdbStatus('DITUTUP');
        }
      } catch (e) {
        setPpdbStatus('DITUTUP');
      } finally {
        setLoading(false);
      }
    };
    
    fetchStatus();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p className="mt-4 text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Selamat Datang */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 rounded-2xl p-8 mb-8 text-white overflow-hidden relative"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <GraduationCap className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Selamat Datang Kembali!</h1>
              <p className="text-green-100 text-lg mt-1">
                {dataSiswa?.namaLengkap ? `Halo, ${dataSiswa.namaLengkap} 👋` : 'Lengkapi data pendaftaranmu sekarang'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`px-4 py-2 rounded-full text-sm font-medium ${
              ppdbStatus === 'DIBUKA' ? 'bg-white/20 text-white' : 'bg-red-500/20 text-red-100'
            }`}>
              {ppdbStatus === 'DIBUKA' ? 'Pendaftaran Dibuka' : 'Pendaftaran Ditutup'}
            </span>
          </div>
        </div>
        <p className="text-green-50 max-w-3xl mt-4">
          Terima kasih telah memilih MTsS Puncak Alai sebagai tempat menimba ilmu. 
          {ppdbStatus === 'DIBUKA' 
            ? " Silakan lengkapi semua tahapan pendaftaran agar dapat segera mengirim formulir."
            : " Pantau terus informasi terbaru dari kami untuk jadwal pendaftaran selanjutnya."
          }
        </p>
      </motion.section>

      {/* Progress Overview dengan Grafik Premium */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Progress Circle */}
          <div className="text-center">
            <div className="relative w-48 h-48 mx-auto">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle cx="96" cy="96" r="88" stroke="#e5e7eb" strokeWidth="12" fill="none" />
                <circle
                  cx="96" cy="96" r="88"
                  stroke={progressPercent === 100 ? '#10b981' : '#3b82f6'}
                  strokeWidth="12" fill="none"
                  strokeDasharray={`${2.83 * progressPercent} 283`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div>
                  <p className="text-5xl font-bold text-gray-800">{Math.round(progressPercent)}%</p>
                  <p className="text-sm text-gray-600 mt-1">Tercapai</p>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Details */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
              <TrendingUp className="w-10 h-10 text-emerald-600" />
              Progress Pendaftaran Anda
            </h2>
            <div className="space-y-4">
              {progressSteps.map((step, i) => {
                const filled = i < completedSteps;
                return (
                  <div key={i} className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg ${
                      filled ? 'bg-emerald-600' : 'bg-gray-300'
                    }`}>
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-gray-700">{step.label}</p>
                        <span className={`text-sm font-medium ${filled ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {filled ? 'Selesai' : 'Belum'}
                        </span>
                      </div>
                      <div className="mt-2 h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-700 ${filled ? 'bg-emerald-600 w-full' : 'bg-gray-400 w-0'}`} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-600 mt-6 text-center">
          {progressPercent === 100 
            ? "Selamat! Anda telah melengkapi semua data pendaftaran. Klik tombol 'Kirim Pendaftaran' untuk menyelesaikan proses."
            : `Anda telah melengkapi ${Math.round(progressPercent)}% data pendaftaran. Silakan lengkapi data yang tersisa.`
          }
        </p>
      </motion.div>

      {/* Quick Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { 
            label: 'Data Pribadi', 
            filled: !!dataSiswa, 
            icon: User, 
            color: 'from-blue-500 to-cyan-500',
            path: '/calonsiswa/data-siswa'
          },
          { 
            label: 'Orang Tua/Wali', 
            filled: !!(dataOrangTua?.ayah?.namaLengkap && dataOrangTua?.ibu?.namaLengkap), 
            icon: Users, 
            color: 'from-purple-500 to-pink-500',
            path: '/calonsiswa/data-orang-tua'
          },
          { 
            label: 'Data Tambahan', 
            filled: !!dataTambahan, 
            icon: FileText, 
            color: 'from-amber-500 to-orange-500',
            path: '/calonsiswa/data-tambahan'
          },
          { 
            label: 'Dokumen', 
            filled: dataDokumen && Object.values(dataDokumen).some((v: any) => v?.fileName), 
            icon: Upload, 
            color: 'from-green-500 to-emerald-500',
            path: '/calonsiswa/dokumen'
          },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white`}>
                  <Icon className="w-6 h-6" />
                </div>
                {item.filled ? (
                  <CheckCircle className="w-8 h-8 text-green-500" />
                ) : (
                  <AlertCircle className="w-8 h-8 text-amber-500" />
                )}
              </div>
              <h3 className="font-semibold text-gray-800">{item.label}</h3>
              <p className={`text-sm mt-2 ${item.filled ? 'text-green-600' : 'text-amber-600'}`}>
                {item.filled ? 'Sudah lengkap' : 'Perlu dilengkapi'}
              </p>
              <Link href={item.path} className="flex items-center text-sm font-medium text-green-600 hover:text-green-700 mt-3">
                {item.filled ? 'Lihat Data' : 'Isi Sekarang'}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Informasi Penting */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-3">
              <Info className="w-6 h-6 text-blue-600" />
              Informasi Penting
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Jadwal Pendaftaran</h3>
                  <p className="text-sm text-gray-600 mt-1">Pendaftaran dibuka mulai 1 Januari 2024 hingga 31 Januari 2024.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FileText className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Persyaratan Pendaftaran</h3>
                  <p className="text-sm text-gray-600 mt-1">Pastikan Anda telah melengkapi semua data dan mengupload dokumen yang diperlukan.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Award className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Proses Seleksi</h3>
                  <p className="text-sm text-gray-600 mt-1">Hasil seleksi akan diumumkan pada tanggal 15 Februari 2024 melalui website dan SMS.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-md p-6 border border-blue-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <Phone className="w-5 h-5 mr-2 text-blue-600" />
            Hubungi Kami
          </h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <MapPin className="w-4 h-4 text-gray-600" />
              <p className="text-sm text-gray-700">Jl. Pendidikan No. 123, Puncak Alai</p>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-gray-600" />
              <p className="text-sm text-gray-700">(0752) 123-4567</p>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-gray-600" />
              <p className="text-sm text-gray-700">info@mtsspuncakalai.sch.id</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-blue-200">
            <p className="text-xs text-gray-600">Jam Layanan:</p>
            <p className="text-sm font-medium text-gray-800">Senin - Jumat: 08.00 - 16.00 WIB</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      {progressPercent === 100 && ppdbStatus === 'DIBUKA' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="font-semibold text-green-800 text-lg">Siap Mengirim Pendaftaran!</h3>
              <p className="text-sm text-green-700 mt-1">Semua data telah lengkap. Klik tombol di bawah untuk mengirim pendaftaran Anda.</p>
            </div>
            <Link href="/calonsiswa/dokumen">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2"
              >
                <span>Kirim Pendaftaran</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      )}
    </>
  );
}