// src/components/guest/pages/Homepage.tsx (atau Ppdb.tsx)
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
  Megaphone, // Icon baru untuk Pengumuman
} from 'lucide-react';
import { motion } from 'framer-motion';

function Ppdb() {
  // ALUR PENDAFTARAN DIPERBARUI — 5 LANGKAH, AKHIR: PENGUMUMAN
  const alurPendaftaran = [
    { 
      step: '01', 
      title: 'Registrasi Akun', 
      description: 'Buat akun dengan email dan nomor handphone yang aktif', 
      icon: UserCheck, 
      color: 'from-blue-500 to-cyan-500' 
    },
    { 
      step: '02', 
      title: 'Isi Formulir', 
      description: 'Lengkapi data diri, orang tua, dan informasi pendukung', 
      icon: FileText, 
      color: 'from-purple-500 to-pink-500' 
    },
    { 
      step: '03', 
      title: 'Upload Dokumen', 
      description: 'Unggah semua berkas persyaratan dalam format yang benar', 
      icon: Upload, 
      color: 'from-orange-500 to-amber-500' 
    },
    { 
      step: '04', 
      title: 'Verifikasi Berkas', 
      description: 'Panitia akan memeriksa kelengkapan dan keabsahan dokumen', 
      icon: CheckCircle, 
      color: 'from-teal-500 to-green-500' 
    },
    { 
      step: '05', 
      title: 'Pengumuman Hasil', 
      description: 'Hasil seleksi akan diumumkan secara resmi melalui website & SMS', 
      icon: Megaphone, 
      color: 'from-emerald-500 to-lime-500' 
    },
  ];

  const jadwalKegiatan = [
    { tanggal: '1 - 15 Januari 2025', kegiatan: 'Pendaftaran Online', status: 'Berlangsung' },
    { tanggal: '16 - 20 Januari 2025', kegiatan: 'Verifikasi Berkas', status: 'Mendatang' },
    { tanggal: '21 - 25 Januari 2025', kegiatan: 'Tes Seleksi (jika ada)', status: 'Mendatang' },
    { tanggal: '26 Januari 2025', kegiatan: 'Pengumuman Hasil Seleksi', status: 'Mendatang' },
    { tanggal: '27 - 31 Januari 2025', kegiatan: 'Daftar Ulang & Pembayaran', status: 'Mendatang' },
  ];

  const persyaratan = [
    'Ijazah SD/MI atau Surat Keterangan Lulus (Asli + Fotokopi)',
    'Akta Kelahiran (Asli + Fotokopi)',
    'Kartu Keluarga (Fotokopi)',
    'KTP Orang Tua/Wali (Fotokopi)',
    'Pas Foto ukuran 3x4 background merah (4 lembar)',
    'Surat Keterangan Sehat dari Dokter/Puskesmas',
    'SKHUN SD/MI (Fotokopi)',
  ];

  const kontak = [
    { icon: MapPin, label: 'Alamat', value: 'Jl. Pendidikan No. 123, Puncak Alai, Sumatera Barat' },
    { icon: Phone, label: 'Telepon', value: '(0752) 123-4567 / 0812-3456-7890' },
    { icon: Mail, label: 'Email', value: 'ppdb@mtsspuncakalai.sch.id' },
    { icon: Clock, label: 'Jam Layanan', value: 'Senin - Jumat: 08.00 - 16.00 WIB' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Hero Section - Tetap keren */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 lg:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-md rounded-3xl mb-8">
              <GraduationCap className="w-14 h-14" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold mb-4">
              PPDB TAHUN AJARAN 2025/2026
            </h1>
            <h2 className="text-3xl lg:text-5xl font-bold text-green-100 mb-6">
              MTsS PUNCAK ALAI
            </h2>
            <p className="text-xl max-w-3xl mx-auto mb-10 text-green-50">
              Bergabunglah bersama kami dan wujudkan cita-cita menjadi generasi berakhlak mulia, 
              berprestasi, dan siap menghadapi masa depan.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.a
                href="/guest/ppdb/register"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 bg-white text-green-600 font-bold text-xl rounded-2xl shadow-2xl flex items-center justify-center gap-3 hover:shadow-green-200 transition-all"
              >
                Daftar Sekarang
                <ArrowRight className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="/login"
                className="px-12 py-5 bg-transparent border-4 border-white text-white font-bold text-xl rounded-2xl hover:bg-white hover:text-green-600 transition-all"
              >
                Login Calon Siswa
              </motion.a>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 150L80 135C160 120 320 90 480 75C640 60 800 60 960 67.5C1120 75 1280 90 1360 97.5L1440 105V150H0Z" fill="#f0fdf4" />
          </svg>
        </div>
      </section>

      {/* ALUR PENDAFTARAN — 5 LANGKAH + PANAH KONEKTOR */}
      <section className="py-24 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
              Alur <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">Pendaftaran</span>
            </h2>
            <p className="text-xl text-gray-600">Proses yang mudah, transparan, dan terpercaya</p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-8 relative">
            {/* Garis penghubung antar langkah */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-green-300 via-emerald-400 to-transparent -z-10"></div>

            {alurPendaftaran.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -12 }}
                  className="relative group"
                >
                  <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-green-400">
                    <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-9 h-9 text-white" />
                    </div>
                    <div className="text-5xl font-black text-gray-200 absolute -top-8 left-1/2 -translate-x-1/2">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{item.title}</h3>
                    <p className="text-gray-600 text-center leading-relaxed">{item.description}</p>
                  </div>
                  {/* Panah antar langkah */}
                  {index < alurPendaftaran.length - 1 && (
                    <ChevronRight className="hidden lg:block absolute top-24 -right-10 text-green-400 w-12 h-12" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sisanya tetap sama, hanya sedikit dipercantik */}
      {/* Jadwal, Persyaratan, Kontak, CTA Final — kamu bisa copy dari kode sebelumnya */}
      {/* Atau saya bisa bantu perbarui semuanya kalau kamu mau */}

      {/* CTA Final */}
      <section className="py-24 bg-gradient-to-r from-green-600 to-emerald-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-4xl mx-auto text-center px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-6xl font-extrabold mb-6"
          >
            Jangan Tunggu Lagi!
          </motion.h2>
          <p className="text-2xl mb-10 text-green-100">
            Kuota terbatas. Daftarkan diri Anda sekarang juga!
          </p>
          <motion.a
            href="/guest/ppdb/register"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-4 px-16 py-7 bg-white text-green-600 text-2xl font-bold rounded-full shadow-2xl hover:shadow-green-300 transition-all"
          >
            Mulai Pendaftaran
            <ArrowRight className="w-8 h-8" />
          </motion.a>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-10 text-center">
        <p>© 2025 MTsS Puncak Alai - Penerimaan Peserta Didik Baru</p>
      </footer>
    </div>
  );
}

export default Ppdb;