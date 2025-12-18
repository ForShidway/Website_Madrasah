// src/components/guest/pages/Homepage.tsx
'use client';

import { useState } from 'react';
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
  ChevronRight
} from 'lucide-react';

export default function Homepage() {
  const alurPendaftaran = [
    {
      step: '01',
      title: 'Registrasi Akun',
      description: 'Buat akun dengan mengisi data diri dan email yang valid',
      icon: UserCheck,
      color: 'from-blue-400 to-cyan-400'
    },
    {
      step: '02',
      title: 'Isi Formulir',
      description: 'Lengkapi data pribadi, orang tua, dan informasi lainnya',
      icon: FileText,
      color: 'from-purple-400 to-pink-400'
    },
    {
      step: '03',
      title: 'Upload Dokumen',
      description: 'Unggah dokumen persyaratan yang telah ditentukan',
      icon: Upload,
      color: 'from-orange-400 to-amber-400'
    },
    {
      step: '04',
      title: 'Verifikasi',
      description: 'Tunggu proses verifikasi dari panitia PPDB',
      icon: CheckCircle,
      color: 'from-green-400 to-emerald-400'
    }
  ];

  const jadwalKegiatan = [
    { tanggal: '1 - 15 Januari 2024', kegiatan: 'Pendaftaran Online', status: 'Berlangsung' },
    { tanggal: '16 - 20 Januari 2024', kegiatan: 'Verifikasi Berkas', status: 'Mendatang' },
    { tanggal: '21 - 25 Januari 2024', kegiatan: 'Tes Seleksi', status: 'Mendatang' },
    { tanggal: '26 Januari 2024', kegiatan: 'Pengumuman Hasil', status: 'Mendatang' },
    { tanggal: '27 - 31 Januari 2024', kegiatan: 'Daftar Ulang', status: 'Mendatang' }
  ];

  const persyaratan = [
    'Ijazah SD/MI atau Surat Keterangan Lulus (Asli & Fotokopi)',
    'Akta Kelahiran (Asli & Fotokopi)',
    'Kartu Keluarga (Fotokopi)',
    'KTP Orang Tua (Fotokopi)',
    'Pas Foto 3x4 (4 lembar)',
    'Surat Keterangan Sehat dari Dokter',
    'SKHUN SD/MI (Fotokopi)'
  ];

  const kontak = [
    { icon: MapPin, label: 'Alamat', value: 'Jl. Pendidikan No. 123, Puncak Alai, Sumatera Barat' },
    { icon: Phone, label: 'Telepon', value: '(0752) 123-4567 / 0812-3456-7890' },
    { icon: Mail, label: 'Email', value: 'ppdb@mtsspuncakalai.sch.id' },
    { icon: Clock, label: 'Jam Layanan', value: 'Senin - Jumat: 08.00 - 16.00 WIB' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6 shadow-xl">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
              PENERIMAAN PESERTA DIDIK BARU
            </h1>
            <h2 className="text-2xl lg:text-3xl font-semibold text-green-100 mb-6">
              MTsS PUNCAK ALAI
            </h2>
            <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto leading-relaxed">
              PPDB telah dibuka untuk tahun ajaran baru! Nikmati pendidikan berkualitas dengan 
              fasilitas modern, bimbingan dari guru profesional, dan program unggulan yang 
              mendukung prestasi akademik dan pengembangan karakter. Jangan lewatkan 
              kesempatan untuk menjadi bagian dari keluarga besar MAN 1 Padang Panjang, 
              tempat di mana impian masa depan Anda dimulai!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="group px-10 py-5 bg-white text-green-600 font-bold text-lg rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3">
                <span>Daftar Sekarang</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-5 bg-transparent border-2 border-white text-white font-bold text-lg rounded-2xl hover:bg-white hover:text-green-600 transition-all duration-300">
                Login
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">850+</div>
                <div className="text-green-100 text-sm">Siswa Aktif</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">45+</div>
                <div className="text-green-100 text-sm">Guru Profesional</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">120+</div>
                <div className="text-green-100 text-sm">Prestasi</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">25+</div>
                <div className="text-green-100 text-sm">Tahun Berpengalaman</div>
              </div>
            </div>
          </div>
        </div>

        {/* Curved Bottom */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="rgb(239 246 255)"/>
          </svg>
        </div>
      </section>

      {/* Alur Pendaftaran */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Alur <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Pendaftaran</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Ikuti langkah-langkah mudah berikut untuk menyelesaikan proses pendaftaran
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {alurPendaftaran.map((alur, index) => {
              const Icon = alur.icon;
              return (
                <div key={index} className="relative group">
                  {/* Connecting Line */}
                  {index < alurPendaftaran.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-full w-full h-1 bg-gradient-to-r from-green-300 to-transparent -translate-x-1/2 z-0"></div>
                  )}
                  
                  <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-gray-100 group-hover:border-green-300">
                    <div className="absolute -top-6 left-8">
                      <div className={`w-12 h-12 bg-gradient-to-br ${alur.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                        {alur.step}
                      </div>
                    </div>
                    
                    <div className={`w-16 h-16 mx-auto mb-6 mt-4 bg-gradient-to-br ${alur.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{alur.title}</h3>
                    <p className="text-gray-600 text-center text-sm leading-relaxed">{alur.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jadwal Kegiatan */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Jadwal <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Kegiatan</span>
            </h2>
            <p className="text-lg text-gray-600">
              Timeline pelaksanaan PPDB Tahun Ajaran 2024/2025
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-xl border-2 border-green-100">
            <div className="space-y-4">
              {jadwalKegiatan.map((jadwal, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="bg-green-100 rounded-lg p-3 flex-shrink-0">
                        <Calendar className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{jadwal.kegiatan}</h3>
                        <p className="text-gray-600">{jadwal.tanggal}</p>
                      </div>
                    </div>
                    <div>
                      <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${
                        jadwal.status === 'Berlangsung' 
                          ? 'bg-green-100 text-green-700 border-2 border-green-300' 
                          : 'bg-gray-100 text-gray-600 border-2 border-gray-300'
                      }`}>
                        {jadwal.status === 'Berlangsung' && <Clock className="w-4 h-4 mr-2" />}
                        {jadwal.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Persyaratan */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Persyaratan <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Pendaftaran</span>
            </h2>
            <p className="text-lg text-gray-600">
              Dokumen yang harus disiapkan untuk proses pendaftaran
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-purple-100">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center shadow-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Dokumen Wajib</h3>
              </div>
              <ul className="space-y-4">
                {persyaratan.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white shadow-xl">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <Download className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Download Panduan</h3>
                <p className="mb-6 text-blue-50">
                  Unduh panduan lengkap pendaftaran PPDB untuk informasi lebih detail
                </p>
                <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center space-x-2">
                  <Download className="w-5 h-5" />
                  <span>Download Panduan PDF</span>
                </button>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-8 text-white shadow-xl">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <Info className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Perhatian</h3>
                <ul className="space-y-2 text-orange-50">
                  <li className="flex items-start space-x-2">
                    <ChevronRight className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>Pastikan semua dokumen dalam kondisi baik dan terbaca</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <ChevronRight className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>File upload maksimal 2MB per dokumen</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <ChevronRight className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>Format file: PDF, JPG, atau PNG</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kontak & Informasi */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Hubungi <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Kami</span>
            </h2>
            <p className="text-lg text-gray-600">
              Butuh bantuan? Silakan hubungi kami melalui kontak di bawah ini
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {kontak.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border-2 border-gray-100 hover:border-green-300 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{item.label}</h3>
                      <p className="text-gray-600">{item.value}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full"></div>
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white rounded-full"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Siap Bergabung dengan Kami?
          </h2>
          <p className="text-xl text-green-100 mb-10 max-w-2xl mx-auto">
            Segera daftarkan diri Anda dan raih masa depan cerah bersama MTsS Puncak Alai
          </p>
          <button className="px-12 py-6 bg-white text-green-600 font-bold text-xl rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3 mx-auto">
            <span>Mulai Pendaftaran Sekarang</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">© {new Date().getFullYear()} MTSS PUNCAK ALAI. Hak Cipta Dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}
