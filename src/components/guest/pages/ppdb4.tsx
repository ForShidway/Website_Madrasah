// src/components/guest/pages/Ppdb.tsx
'use client';

import {
  GraduationCap,
  UserCheck,
  FileText,
  Upload,
  CheckCircle,
  Bell,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Clock,
  Info,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Ppdb() {
  // === DATA ALUR PENDAFTARAN (5 LANGKAH) ===
  const alurPendaftaran = [
    {
      step: '01',
      title: 'Registrasi Akun',
      description: 'Buat akun menggunakan email dan nomor HP yang aktif',
      icon: UserCheck,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      step: '02',
      title: 'Isi Formulir',
      description: 'Lengkapi data diri, orang tua/wali, dan informasi pendukung',
      icon: FileText,
      color: 'from-purple-500 to-pink-500',
    },
    {
      step: '03',
      title: 'Upload Dokumen',
      description: 'Unggah semua berkas persyaratan dalam format PDF/JPG',
      icon: Upload,
      color: 'from-orange-500 to-amber-500',
    },
    {
      step: '04',
      title: 'Verifikasi Berkas',
      description: 'Panitia PPDB akan memeriksa kelengkapan dan keabsahan dokumen',
      icon: CheckCircle,
      color: 'from-teal-500 to-green-500',
    },
    {
      step: '05',
      title: 'Pengumuman Hasil',
      description: 'Hasil seleksi diumumkan melalui website dan notifikasi SMS',
      icon: Bell,
      color: 'from-emerald-500 to-lime-500',
    },
  ];

  // === JADWAL KEGIATAN PPDB ===
  const jadwalKegiatan = [
    { tanggal: '1 - 15 Januari 2025', kegiatan: 'Pendaftaran Online', status: 'Berlangsung' },
    { tanggal: '16 - 20 Januari 2025', kegiatan: 'Verifikasi Berkas', status: 'Mendatang' },
    { tanggal: '21 - 25 Januari 2025', kegiatan: 'Tes Seleksi (jika diperlukan)', status: 'Mendatang' },
    { tanggal: '26 Januari 2025', kegiatan: 'Pengumuman Hasil Seleksi', status: 'Mendatang' },
    { tanggal: '27 - 31 Januari 2025', kegiatan: 'Daftar Ulang & Pembayaran', status: 'Mendatang' },
  ];

  // === PERSYARATAN PENDAFTARAN ===
  const persyaratan = [
    'Ijazah SD/MI atau Surat Keterangan Lulus (asli + fotokopi)',
    'Akta Kelahiran (asli + fotokopi)',
    'Kartu Keluarga (fotokopi)',
    'KTP Orang Tua/Wali (fotokopi)',
    'Pas Foto 3x4 background merah (4 lembar)',
    'Surat Keterangan Sehat dari dokter/puskesmas',
    'SKHUN SD/MI (fotokopi)',
  ];

  // === KONTAK PANITIA ===
  const kontak = [
    { icon: MapPin, label: 'Alamat', value: 'Jl. Pendidikan No. 123, Puncak Alai, Sumatera Barat' },
    { icon: Phone, label: 'Telepon', value: '(0752) 123-4567 / 0812-3456-7890' },
    { icon: Mail, label: 'Email', value: 'ppdb@mtsspuncakalai.sch.id' },
    { icon: Clock, label: 'Jam Layanan', value: 'Senin - Jumat: 08.00 - 16.00 WIB' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 text-white">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-md rounded-3xl mb-8">
              <GraduationCap className="w-14 h-14" />
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
              PPDB 2025/2026
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-green-100 mb-6">
              MTsS PUNCAK ALAI
            </h2>
            <p className="text-xl max-w-4xl mx-auto mb-10 text-green-50">
              Bergabunglah bersama kami untuk meraih pendidikan berkualitas, berakhlak mulia, 
              dan siap menghadapi masa depan gemilang.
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

        {/* Wave Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 150L80 130C160 110 320 70 480 60C640 50 800 70 960 80C1120 90 1280 90 1360 90L1440 90V150H0Z" fill="#f0fdf4" />
          </svg>
        </div>
      </section>

      {/* ALUR PENDAFTARAN */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
              Alur <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">Pendaftaran</span>
            </h2>
            <p className="text-xl text-gray-600">Proses mudah, cepat, dan transparan</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {alurPendaftaran.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -12 }}
                  className="relative group"
                >
                  <div className="bg-gradient-to-br from-white to-green-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border border-green-100 h-full text-center">
                    <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <Icon className="w-9 h-9 text-white" />
                    </div>
                    <div className="text-5xl font-black text-green-100 absolute -top-6 left-1/2 -translate-x-1/2">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* JADWAL KEGIATAN */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Jadwal <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">PPDB</span>
            </h2>
          </motion.div>

          <div className="space-y-5">
            {jadwalKegiatan.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow border-l-4 border-green-500"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {item.tanggal}
                      </p>
                      <p className="text-lg font-semibold text-gray-900">{item.kegiatan}</p>
                    </div>
                  </div>
                  <span className={`px-5 py-2 rounded-full text-sm font-bold ${
                    item.status === 'Berlangsung'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PERSYARATAN */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Persyaratan <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">Pendaftaran</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {persyaratan.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 bg-green-50 rounded-xl p-5 border border-green-200"
              >
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <p className="text-gray-800 font-medium">{item}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-10 bg-amber-50 border border-amber-300 rounded-xl p-6"
          >
            <div className="flex items-start gap-4">
              <Info className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-amber-900">Catatan Penting</h4>
                <p className="text-amber-800 mt-1">
                  Semua dokumen harus asli dan fotokopi yang jelas. Bawa dokumen asli saat verifikasi.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HUBUNGI KAMI */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Hubungi <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">Panitia PPDB</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {kontak.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg text-center border border-green-100"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900">{item.label}</h4>
                  <p className="text-gray-700 mt-2 text-sm">{item.value}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 bg-gradient-to-r from-green-600 to-emerald-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-4xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
              Jangan Tunggu Lagi!
            </h2>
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
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center">
        <p className="text-sm">
          © 2025 MTsS Puncak Alai - Penerimaan Peserta Didik Baru. Hak Cipta Dilindungi.
        </p>
      </footer>
    </div>
  );
}