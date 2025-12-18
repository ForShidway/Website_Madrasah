// src/components/calonsiswa/pages/Dashboard.tsx
'use client';

import { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import {

  User, Users, FileText, Upload, CheckCircle, AlertCircle, Clock, ArrowRight,

  GraduationCap, Calendar, Phone, Mail, MapPin, TrendingUp, Info, Award, ChevronRight, Download, XCircle

} from 'lucide-react';

import { motion } from 'framer-motion';

import { useSession } from 'next-auth/react';

import Link from 'next/link';

import { generateFormulirPDF } from '@/src/lib/pdfGenerator';

import { getPpdbStatus } from '@/src/lib/ppdb-status';



// ===== HELPER FUNCTIONS =====

const getStoredData = (key: string, userId: string | null, fallback: any) => {

  if (typeof window === 'undefined' || !userId) return fallback;

  try {

    const item = localStorage.getItem(`${key}_user_${userId}`);

    return item ? JSON.parse(item) : fallback;

  } catch {

    return fallback;

  }

};



// ===== VALIDASI FUNCTIONS =====

const isDataSiswaComplete = (data: any): boolean => {

  if (!data) return false;

  const required = ['namaLengkap', 'jenisKelamin', 'tempatLahir', 'tanggalLahir', 'agama', 

    'alamatLengkap', 'desaNagari', 'kecamatan', 'kabupatenKota', 'nomorHpAktif', 'asalSekolah', 'tahunLulus'];

  return required.every(field => data[field] && data[field].toString().trim() !== '');

};



const isDataOrangTuaComplete = (data: any): boolean => {

  if (!data) return false;

  const ayahOK = data.ayah?.namaLengkap?.trim() && data.ayah?.pekerjaan?.trim() && 

    data.ayah?.pendidikanTerakhir?.trim() && data.ayah?.noHp?.trim() && data.ayah?.alamatLengkap?.trim();

  const ibuOK = data.ibu?.namaLengkap?.trim() && data.ibu?.pekerjaan?.trim() && 

    data.ibu?.pendidikanTerakhir?.trim() && data.ibu?.noHp?.trim() && data.ibu?.alamatLengkap?.trim();

  return !!(ayahOK && ibuOK);

};



const isDataTambahanComplete = (data: any): boolean => {

  if (!data) return false;

  // Cek keberadaan objek jarak, bukan .trim()

  return !!(data.tinggalBersama?.trim() && data.jarakRumahKeMadrasah && data.transportasiKeMadrasah?.trim());

};



const isDokumenComplete = (data: any): boolean => {

  if (!data) return false;

  const docs = ['ijazahSD', 'skhu', 'aktaKelahiran', 'kartuKeluarga', 'pasFoto', 'ktpOrangTua'];

  const allDocsOK = docs.every(doc => data[doc]?.fileName?.trim());

  return allDocsOK && data.pernyataanSetuju === true;

};



// ===== INTERFACES =====

interface MapLocation {

  latitude: number;

  longitude: number;

  distance: number;

  address: string;

}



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

  ayah: { namaLengkap: string; pekerjaan: string; pendidikanTerakhir: string; noHp: string; alamatLengkap: string; };

  ibu: { namaLengkap: string; pekerjaan: string; pendidikanTerakhir: string; noHp: string; alamatLengkap: string; };

  wali: { namaLengkap: string; pekerjaan: string; pendidikanTerakhir: string; noHp: string; alamatLengkap: string; };

}



interface DataTambahan {

  tinggalBersama: string;

  jarakRumahKeMadrasah: MapLocation | null; // <-- FIX: Tipe data yang benar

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



  const [ppdbSettings, setPpdbSettings] = useState<{



    status: 'DIBUKA' | 'DITUTUP';



    tanggalMulai: string | null;



    tanggalSelesai: string | null;



  } | null>(null);



  const [loading, setLoading] = useState(true);



  const [statusPendaftaran, setStatusPendaftaran] = useState<any>(null);







  const userId = session?.user?.id || null;







  // Data dari localStorage dengan user ID



  const dataSiswa = getStoredData('dataSiswa', userId, null) as FormData | null;



  const dataOrangTua = getStoredData('dataOrangTua', userId, null) as DataOrangTua | null;



  const dataTambahan = getStoredData('dataTambahan', userId, null) as DataTambahan | null;



  const dataDokumen = getStoredData('dataDokumen', userId, null) as DokumenData | null;







  // ===== CEK KELENGKAPAN SETIAP FORM =====



  const isStep1Complete = isDataSiswaComplete(dataSiswa);



  const isStep2Complete = isDataOrangTuaComplete(dataOrangTua);



  const isStep3Complete = isDataTambahanComplete(dataTambahan);



  const isStep4Complete = isDokumenComplete(dataDokumen);







  // ===== HITUNG PROGRESS =====



  const progressSteps = [



    { key: 'dataSiswa', label: 'Data Siswa', path: '/calonsiswa/pendaftaran/data-siswa', complete: isStep1Complete },



    { key: 'dataOrangTua', label: 'Data Orang Tua', path: '/calonsiswa/pendaftaran/data-orangtua', complete: isStep2Complete },



    { key: 'dataTambahan', label: 'Data Tambahan', path: '/calonsiswa/pendaftaran/data-tambahan', complete: isStep3Complete },



    { key: 'dokumen', label: 'Dokumen', path: '/calonsiswa/pendaftaran/dokumen', complete: isStep4Complete },



  ];







  const completedSteps = progressSteps.filter(step => step.complete).length;







  // Progress: 0-90% untuk form, 100% jika sudah submit



  let progressPercent = 0;



  if (statusPendaftaran) {



    progressPercent = 100; // Sudah submit



  } else if (completedSteps === 4) {



    progressPercent = 90; // Semua form lengkap tapi belum submit



  } else {



    progressPercent = (completedSteps / 4) * 90; // Max 90% sebelum submit



  }







  // Fungsi download formulir



  const handleDownloadFormulir = () => {



    if (!statusPendaftaran) {



      alert('Data pendaftaran tidak tersedia!');



      return;



    }







    const formulirData = {



      noPendaftaran: statusPendaftaran.noPendaftaran,



      tanggalDaftar: statusPendaftaran.tanggalDaftar,



      dataSiswa: statusPendaftaran.dataSiswa,



      dataOrangTua: statusPendaftaran.dataOrangTua,



      dataTambahan: statusPendaftaran.dataTambahan,



    };







    try {



      generateFormulirPDF(formulirData);



      alert('✅ Formulir berhasil diunduh!');



    } catch (error) {



      console.error('Error generating PDF:', error);



      alert('❌ Gagal membuat PDF. Silakan coba lagi.');



    }



  };







  useEffect(() => {



    const fetchData = async () => {



      try {



        const settings = await getPpdbStatus();



        setPpdbSettings(settings);







        const statusRes = await fetch('/api/pendaftaran/status');



        const statusData = await statusRes.json();



        if (statusData.success && statusData.sudahDaftar) {



          setStatusPendaftaran(statusData.data);



        }



      } catch (e) {



        console.error('Error fetching data:', e);



        setPpdbSettings({ status: 'DITUTUP', tanggalMulai: null, tanggalSelesai: null }); // Fallback



      } finally {



        setLoading(false);



      }



    };



    



    if (userId) {



      fetchData();



    }



  }, [userId]);







  const formatDate = (dateString: string | null) => {



    if (!dateString) return '';



    return new Date(dateString).toLocaleDateString('id-ID', {



      day: 'numeric',



      month: 'long',



      year: 'numeric',



    });



  };







  const jadwalText = ppdbSettings?.tanggalMulai && ppdbSettings?.tanggalSelesai



    ? `Pendaftaran dibuka mulai ${formatDate(ppdbSettings.tanggalMulai)} hingga ${formatDate(ppdbSettings.tanggalSelesai)}.`



    : 'Jadwal pendaftaran akan segera diumumkan.';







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







  // Konfigurasi warna dan teks berdasarkan status



  const getStatusProps = (status: string) => {



    switch (status) {



      case 'DITERIMA':



        return {



          bgColor: 'bg-green-50',



          borderColor: 'border-green-600',



          Icon: CheckCircle,



          iconColor: 'text-green-600',



          title: '🎉 Selamat! Pendaftaran Anda Diterima.',



          titleColor: 'text-green-800',



          textColor: 'text-green-700',



          statusTextColor: 'text-green-600 font-bold',



        };



      case 'DITOLAK':



        return {



          bgColor: 'bg-red-50',



          borderColor: 'border-red-600',



          Icon: XCircle,



          iconColor: 'text-red-600',



          title: '⚠️ Mohon Maaf, Pendaftaran Anda Ditolak.',



          titleColor: 'text-red-800',



          textColor: 'text-red-700',



          statusTextColor: 'text-red-600 font-bold',



        };



      default: // PENDING



        return {



          bgColor: 'bg-yellow-50',



          borderColor: 'border-yellow-600',



          Icon: Clock,



          iconColor: 'text-yellow-600',



          title: 'Pendaftaran Anda telah berhasil dikirim dan sedang diproses.',



          titleColor: 'text-yellow-800',



          textColor: 'text-yellow-700',



          statusTextColor: 'text-yellow-600 font-bold',



        };



    }



  };







  const statusProps = statusPendaftaran ? getStatusProps(statusPendaftaran.status) : null;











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



              ppdbSettings?.status === 'DIBUKA' ? 'bg-white/20 text-white' : 'bg-red-500/20 text-red-100'



            }`}>



              {ppdbSettings?.status === 'DIBUKA' ? 'Pendaftaran Dibuka' : 'Pendaftaran Ditutup'}



            </span>



          </div>



        </div>



        <p className="text-green-50 max-w-3xl mt-4">



          Terima kasih telah memilih MTsS Puncak Alai sebagai tempat menimba ilmu. 



          {ppdbSettings?.status === 'DIBUKA' 



            ? " Silakan lengkapi semua tahapan pendaftaran agar dapat segera mengirim formulir."



            : " Pantau terus informasi terbaru dari kami untuk jadwal pendaftaran selanjutnya."



          }



        </p>



      </motion.section>







      {/* Status Pendaftaran (Jika Sudah Submit) */}



      {statusPendaftaran && statusProps && (



        <motion.div 



          initial={{ opacity: 0, y: 20 }}



          animate={{ opacity: 1, y: 0 }}



          className={`${statusProps.bgColor} border-l-4 ${statusProps.borderColor} p-6 rounded-lg mb-8`}



        >



          <div className="flex items-start space-x-3">



            <statusProps.Icon className={`w-6 h-6 ${statusProps.iconColor} flex-shrink-0 mt-0.5`} />



            <div>



              <p className={`font-semibold ${statusProps.titleColor} text-lg`}>{statusProps.title}</p>



              <p className={`text-sm ${statusProps.textColor} mt-1`}>



                No. Pendaftaran: <strong>{statusPendaftaran.noPendaftaran}</strong>



              </p>



              <p className={`text-sm ${statusProps.textColor}`}>



                Status: <strong className={statusProps.statusTextColor}>{statusPendaftaran.status}</strong>



              </p>



              {statusPendaftaran.message && (



                <p className={`text-sm ${statusProps.textColor} mt-2 p-2 rounded-md ${statusProps.bgColor === 'bg-yellow-50' ? 'bg-yellow-100' : statusProps.bgColor === 'bg-red-50' ? 'bg-red-100' : 'bg-green-100'}`}>



                  <strong>Pesan dari Panitia:</strong> {statusPendaftaran.message}



                </p>



              )}



            </div>



          </div>



        </motion.div>



      )}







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



                {/* Background circle */}



                <circle cx="96" cy="96" r="88" stroke="#e5e7eb" strokeWidth="12" fill="none" />



                {/* Progress circle - HIJAU PENUH jika 100% */}



                <circle



                  cx="96" cy="96" r="88"



                  stroke={progressPercent === 100 ? '#10b981' : progressPercent >= 90 ? '#eab308' : '#3b82f6'}



                  strokeWidth="12" fill="none"



                  strokeDasharray={`${2.83 * progressPercent} 283`}



                  className="transition-all duration-1000"



                />



              </svg>



              <div className="absolute inset-0 flex items-center justify-center">



                <div>



                  <p className={`text-5xl font-bold ${



                    progressPercent === 100 ? 'text-green-600' : 



                    progressPercent >= 90 ? 'text-yellow-600' : 'text-blue-600'



                  }`}>



                    {Math.round(progressPercent)}%



                  </p>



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



                // Jika sudah submit, semua dianggap complete



                const filled = statusPendaftaran ? true : step.complete;



                return (



                  <div key={i} className="flex items-center gap-4">



                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg ${



                      filled ? 'bg-emerald-600' : 'bg-gray-300'



                    }`}>



                      {filled ? <CheckCircle className="w-6 h-6" /> : i + 1}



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



            ? "🎉 Selamat! Pendaftaran Anda telah berhasil dikirim dan sedang diproses."



            : progressPercent >= 90



            ? "⚠️ Hampir selesai! Semua form sudah lengkap. Klik tombol 'Kirim Pendaftaran' di halaman Dokumen untuk menyelesaikan."



            : `Anda telah melengkapi ${Math.round(progressPercent)}% data pendaftaran. Silakan lengkapi data yang tersisa.`



          }



        </p>



      </motion.div>







      {/* Quick Status Cards */}



      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">



        {[



          { 



            label: 'Data Pribadi', 



            filled: statusPendaftaran ? true : isStep1Complete, 



            icon: User, 



            color: 'from-blue-500 to-cyan-500',



            path: '/calonsiswa/pendaftaran/data-siswa'



          },



          { 



            label: 'Orang Tua/Wali', 



            filled: statusPendaftaran ? true : isStep2Complete, 



            icon: Users, 



            color: 'from-purple-500 to-pink-500',



            path: '/calonsiswa/pendaftaran/data-orangtua'



          },



          { 



            label: 'Data Tambahan', 



            filled: statusPendaftaran ? true : isStep3Complete, 



            icon: FileText, 



            color: 'from-amber-500 to-orange-500',



            path: '/calonsiswa/pendaftaran/data-tambahan'



          },



          { 



            label: 'Dokumen', 



            filled: statusPendaftaran ? true : isStep4Complete, 



            icon: Upload, 



            color: 'from-green-500 to-emerald-500',



            path: '/calonsiswa/pendaftaran/dokumen'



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



              {!statusPendaftaran && (



                <Link href={item.path} className="flex items-center text-sm font-medium text-green-600 hover:text-green-700 mt-3">



                  {item.filled ? 'Lihat Data' : 'Isi Sekarang'}



                  <ChevronRight className="w-4 h-4 ml-1" />



                </Link>



              )}



            </motion.div>



          );



        })}



      </div>







      {/* Button Download Formulir - Tampil jika sudah submit */}



      {statusPendaftaran && (



        <motion.div 



          initial={{ opacity: 0, y: 20 }}



          animate={{ opacity: 1, y: 0 }}



          transition={{ delay: 0.3 }}



          className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8"



        >



          <div className="flex flex-col md:flex-row items-center justify-between gap-4">



            <div className="flex items-start space-x-3">



              <Download className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />



              <div>



                <h3 className="font-semibold text-blue-800 text-lg">Download Formulir Pendaftaran</h3>



                <p className="text-sm text-blue-700 mt-1">



                  Unduh formulir pendaftaran Anda dalam format PDF untuk arsip pribadi.



                </p>



              </div>



            </div>



            <motion.button



              whileHover={{ scale: 1.05 }}



              whileTap={{ scale: 0.95 }}



              onClick={handleDownloadFormulir}



              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 whitespace-nowrap"



            >



              <Download className="w-5 h-5" />



              <span>Download Formulir</span>



            </motion.button>



          </div>



        </motion.div>



      )}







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



                  <p className="text-sm text-gray-600 mt-1">{jadwalText}</p>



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



                  <p className="text-sm text-gray-600 mt-1">Hasil seleksi akan diumumkan melalui website </p>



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



              <MapPin className="w-10 h-10 text-gray-600" />



              <p className="text-sm text-gray-700">Puncak Alai, Tj. Alam, Kec. Tj. Baru, Kabupaten Tanah Datar, Sumatera Barat</p>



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







      {/* Action Button - Tampil saat 90% (belum submit) */}



      {progressPercent >= 90 && progressPercent < 100 && ppdbSettings?.status === 'DIBUKA' && (



        <motion.div 



          initial={{ opacity: 0, y: 20 }}



          animate={{ opacity: 1, y: 0 }}



          transition={{ delay: 0.5 }}



          className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg"



        >



          <div className="flex flex-col md:flex-row items-center justify-between">



            <div className="mb-4 md:mb-0">



              <h3 className="font-semibold text-yellow-800 text-lg">⚠️ Hampir Selesai!</h3>



              <p className="text-sm text-yellow-700 mt-1">Semua form telah lengkap. Klik tombol di samping untuk mengirim pendaftaran Anda.</p>



            </div>



            <Link href="/calonsiswa/pendaftaran/dokumen">



              <motion.button



                whileHover={{ scale: 1.05 }}



                whileTap={{ scale: 0.95 }}



                className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2"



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
