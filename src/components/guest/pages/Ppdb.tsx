// src/components/guest/pages/Homepage.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  GraduationCap,
  Users,
  Calendar,
  CheckCircle,
  ArrowRight,
  FileText,
  Upload,
  UserCheck,
  Clock,
  MapPin,
  Phone,
  Mail,
  Download,
  Info,
  ChevronRight,
  Bell, // Tambahkan ikon untuk pengumuman
} from 'lucide-react';
import { motion } from 'framer-motion';

function Ppdb() {
  const alurPendaftaran = [
    { step: '01', title: 'Registrasi Akun', description: 'Buat akun dengan mengisi data diri dan email yang valid', icon: UserCheck, color: 'from-blue-400 to-cyan-400' },
    { step: '02', title: 'Isi Formulir', description: 'Lengkapi data pribadi, orang tua, dan informasi lainnya', icon: FileText, color: 'from-purple-400 to-pink-400' },
    { step: '03', title: 'Upload Dokumen', description: 'Unggah dokumen persyaratan yang telah ditentukan', icon: Upload, color: 'from-orange-400 to-amber-400' },
    { step: '04', title: 'Verifikasi', description: 'Tunggu proses verifikasi dari panitia PPDB', icon: CheckCircle, color: 'from-green-400 to-emerald-400' },
    { step: '05', title: 'Pengumuman', description: 'Lihat hasil pengumuman kelulusan pada tanggal yang ditentukan', icon: Bell, color: 'from-indigo-400 to-purple-400' },
  ];

  const jadwalKegiatan = [
    { tanggal: '1 - 15 Januari 2024', kegiatan: 'Pendaftaran Online', status: 'Berlangsung' },
    { tanggal: '16 - 20 Januari 2024', kegiatan: 'Verifikasi Berkas', status: 'Mendatang' },
    { tanggal: '21 - 25 Januari 2024', kegiatan: 'Tes Seleksi', status: 'Mendatang' },
    { tanggal: '26 Januari 2024', kegiatan: 'Pengumuman Hasil', status: 'Mendatang' },
    { tanggal: '27 - 31 Januari 2024', kegiatan: 'Daftar Ulang', status: 'Mendatang' },
  ];

  const persyaratan = [
    'Ijazah SD/MI atau Surat Keterangan Lulus (Asli & Fotokopi)',
    'Akta Kelahiran (Asli & Fotokopi)',
    'Kartu Keluarga (Fotokopi)',
    'KTP Orang Tua (Fotokopi)',
    'Pas Foto 3x4 (4 lembar)',
    'Surat Keterangan Sehat dari Dokter',
    'SKHUN SD/MI (Fotokopi)',
  ];

  const kontak = [
    { icon: MapPin, label: 'Alamat', value: 'Jl. Pendidikan No. 123, Puncak Alai, Sumatera Barat' },
    { icon: Phone, label: 'Telepon', value: '(0752) 123-4567 / 0812-3456-7890' },
    { icon: Mail, label: 'Email', value: 'ppdb@mtsspuncakalai.sch.id' },
    { icon: Clock, label: 'Jam Layanan', value: 'Senin - Jumat: 08.00 - 16.00 WIB' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6 shadow-xl">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
                PENERIMAAN PESERTA DIDIK BARU
              </h1>
              <h2 className="text-2xl lg:text-3xl font-semibold text-green-100 mb-6">
                MTsS PUNCAK ALAI
              </h2>
              <p className="text-lg text-green-50 mb-8 leading-relaxed">
                PPDB telah dibuka untuk tahun ajaran baru! Nikmati pendidikan berkualitas dengan
                fasilitas modern, bimbingan dari guru profesional, dan program unggulan yang
                mendukung prestasi akademik dan pengembangan karakter.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-10 py-5 bg-white text-green-600 font-bold text-lg rounded-2xl shadow-2xl flex items-center justify-center space-x-3"
                >
                  <span>Daftar Sekarang</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-transparent border-2 border-white text-white font-bold text-lg rounded-2xl hover:bg-white hover:text-green-600 transition-all duration-300"
                >
                  Login
                </motion.button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {['850+', '45+', '120+', '25+'].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 text-center"
                  >
                    <div className="text-3xl font-bold text-white mb-1">{stat}</div>
                    <div className="text-green-100 text-xs">
                      {i === 0 ? 'Siswa Aktif' : i === 1 ? 'Guru Profesional' : i === 2 ? 'Prestasi' : 'Tahun Berpengalaman'}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative flex justify-center"
            >
              <div className="relative w-full max-w-lg h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                {/* Background gradient profesional */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600"></div>
                
                {/* Overlay pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                  }}></div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full backdrop-blur-sm animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-16 h-16 bg-white/10 rounded-full backdrop-blur-sm animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/3 w-12 h-12 bg-white/10 rounded-full backdrop-blur-sm animate-pulse" style={{ animationDelay: '2s' }}></div>
                
                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <GraduationCap className="w-24 h-24 text-white/80 mb-6" />
                  <h3 className="text-3xl font-bold text-white mb-2">MTsS Puncak Alai</h3>
                  <p className="text-white/80 max-w-xs">Membentuk Generasi Unggul dan Berkarakter</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Curved Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H0Z" fill="#ecfdf5"/>
          </svg>
        </div>
      </section>

      {/* Alur Pendaftaran - Perbaikan posisi dan tata letak */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Alur <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Pendaftaran</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Ikuti langkah-langkah mudah berikut untuk menyelesaikan proses pendaftaran
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {alurPendaftaran.map((alur, index) => {
              const Icon = alur.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="relative group"
                >
                  {index < alurPendaftaran.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-full w-full h-1 bg-gradient-to-r from-green-300 to-transparent -translate-x-1/2 z-0" />
                  )}
                  <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 group-hover:border-green-300 h-full">
                    <div className={`absolute -top-6 left-6 w-12 h-12 bg-gradient-to-br ${alur.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                      {alur.step}
                    </div>
                    <div className={`w-14 h-14 mx-auto mb-4 mt-4 bg-gradient-to-br ${alur.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">{alur.title}</h3>
                    <p className="text-gray-600 text-center text-sm leading-relaxed">{alur.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jadwal Kegiatan */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Jadwal <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Kegiatan</span>
            </h2>
            <p className="text-lg text-gray-600">Timeline pelaksanaan PPDB Tahun Ajaran 2024/2025</p>
          </motion.div>

          <div className="space-y-4">
            {jadwalKegiatan.map((jadwal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border-l-4 border-green-500 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="w-5 h-5 text-green-600" />
                        <span className="font-semibold text-gray-900">{jadwal.tanggal}</span>
                      </div>
                      <p className="text-gray-700 font-medium">{jadwal.kegiatan}</p>
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    jadwal.status === 'Berlangsung' 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {jadwal.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Persyaratan */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Persyaratan <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Pendaftaran</span>
            </h2>
            <p className="text-lg text-gray-600">Dokumen yang perlu disiapkan untuk mendaftar</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {persyaratan.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border-2 border-gray-100 hover:border-green-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-400 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium leading-relaxed">{item}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-blue-50 border-l-4 border-blue-500 rounded-xl p-6"
          >
            <div className="flex items-start gap-4">
              <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-blue-900 mb-2">Catatan Penting</h4>
                <p className="text-blue-800 text-sm leading-relaxed">
                  Pastikan semua dokumen dalam kondisi baik dan jelas. Untuk dokumen yang memerlukan fotokopi, 
                  harap bawa dokumen asli untuk proses verifikasi.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Kontak */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Hubungi <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Kami</span>
            </h2>
            <p className="text-lg text-gray-600">Jangan ragu untuk menghubungi kami jika ada pertanyaan</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {kontak.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all border-2 border-green-100"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{item.label}</h4>
                      <p className="text-gray-700 leading-relaxed">{item.value}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Siap Bergabung dengan Kami?
          </h2>
          <p className="text-xl text-green-100 mb-10 max-w-2xl mx-auto">
            Segera daftarkan diri Anda dan raih masa depan cerah bersama MTsS Puncak Alai
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-white text-green-600 font-bold text-xl rounded-2xl shadow-2xl flex items-center justify-center space-x-3 mx-auto hover:bg-green-50 transition-colors"
          >
            <span>Mulai Pendaftaran Sekarang</span>
            <ArrowRight className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm">© 2025 MTsS Puncak Alai. Hak Cipta Dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}

export default Ppdb;