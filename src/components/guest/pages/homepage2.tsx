// src/components/guest/pages/Homepage.tsx
'use client';

import { useState } from 'react';
import { 
  GraduationCap, 
  Users, 
  Award, 
  BookOpen, 
  Calendar,
  ChevronRight,
  CheckCircle,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  TrendingUp,
  Shield,
  Heart,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function Homepage() {
  const [activeTab, setActiveTab] = useState('visi');

  const features = [
    {
      icon: Shield,
      title: 'Pendidikan Berkualitas',
      description: 'Kurikulum modern dengan standar nasional dan internasional',
      color: 'from-blue-400 to-cyan-400'
    },
    {
      icon: Users,
      title: 'Guru Profesional',
      description: 'Tenaga pengajar berpengalaman dan tersertifikasi',
      color: 'from-purple-400 to-pink-400'
    },
    {
      icon: Award,
      title: 'Prestasi Gemilang',
      description: 'Ratusan prestasi akademik dan non-akademik',
      color: 'from-orange-400 to-red-400'
    },
    {
      icon: Heart,
      title: 'Pembinaan Karakter',
      description: 'Pendidikan moral dan akhlak yang kuat',
      color: 'from-green-400 to-emerald-400'
    }
  ];

  const stats = [
    { icon: Users, label: 'Siswa Aktif', value: '850+', color: 'text-blue-500' },
    { icon: GraduationCap, label: 'Guru Profesional', value: '45+', color: 'text-purple-500' },
    { icon: Award, label: 'Prestasi', value: '120+', color: 'text-orange-500' },
    { icon: TrendingUp, label: 'Tahun Berpengalaman', value: '25+', color: 'text-green-500' }
  ];

  const programs = [
    {
      title: 'Program Tahfidz',
      description: 'Menghafal Al-Quran dengan metode yang menyenangkan',
      icon: BookOpen,
      color: 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200'
    },
    {
      title: 'Sains & Teknologi',
      description: 'Laboratorium lengkap dengan peralatan modern',
      icon: Sparkles,
      color: 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200'
    },
    {
      title: 'Bahasa Asing',
      description: 'Program bahasa Arab dan Inggris intensif',
      icon: Users,
      color: 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200'
    },
    {
      title: 'Ekstrakurikuler',
      description: 'Lebih dari 15 pilihan kegiatan ekstrakurikuler',
      icon: Award,
      color: 'bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200'
    }
  ];

  const timeline = [
    { date: '1 - 15 Jan 2024', title: 'Pendaftaran Online', status: 'active' },
    { date: '16 - 20 Jan 2024', title: 'Seleksi Administrasi', status: 'upcoming' },
    { date: '21 - 25 Jan 2024', title: 'Tes Akademik', status: 'upcoming' },
    { date: '26 Jan 2024', title: 'Pengumuman Hasil', status: 'upcoming' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header Navigation */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  MTsS Puncak Alai
                </h1>
                <p className="text-xs text-gray-500">PPDB 2024/2025</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#beranda" className="text-sm font-medium text-green-600">Beranda</a>
              <a href="#tentang" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Tentang</a>
              <a href="#program" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Program</a>
              <a href="#kontak" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Kontak</a>
            </nav>

            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">
                Login
              </button>
              <button className="px-5 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105">
                Daftar Sekarang
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section dengan Curved Shape */}
      <section className="relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-green-200/30 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-green-50 border border-green-200 rounded-full px-4 py-2">
                <Sparkles className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-700">PPDB 2024/2025 Dibuka!</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Mari Bergabung Bersama Kami di
                <span className="block mt-2 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  MTsS Puncak Alai
                </span>
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                PPDB telah dibuka untuk tahun ajaran baru! Nikmati pendidikan berkualitas dengan 
                fasilitas modern, bimbingan dari guru profesional, dan program unggulan yang 
                mendukung prestasi akademik dan pengembangan karakter.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="group px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Daftar Sekarang</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border-2 border-gray-200 hover:border-green-300">
                  Login
                </button>
              </div>

              {/* Mini Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center lg:text-left">
                      <Icon className={`w-8 h-8 ${stat.color} mx-auto lg:mx-0 mb-2`} />
                      <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-xs text-gray-500">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Illustration */}
            <div className="relative">
              <div className="relative z-10 bg-gradient-to-br from-white to-green-50 rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="aspect-square bg-gradient-to-br from-green-100 via-emerald-50 to-teal-50 rounded-2xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-xl">
                      <GraduationCap className="w-16 h-16 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Pendaftaran Dibuka!</h3>
                    <p className="text-gray-600">Raih masa depan cerah bersama kami</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-purple-200/50 rounded-2xl rotate-12 blur-sm"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-green-200/50 rounded-full blur-sm"></div>
            </div>
          </div>
        </div>

        {/* Curved Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih <span className="text-green-600">MTsS Puncak Alai?</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami berkomitmen memberikan pendidikan terbaik dengan fasilitas modern dan pendekatan holistik
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-green-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Program <span className="text-green-600">Unggulan Kami</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Berbagai program pendidikan untuk mengembangkan potensi siswa secara maksimal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <div 
                  key={index}
                  className={`${program.color} rounded-2xl p-6 border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-2`}
                >
                  <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-md">
                    <Icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{program.title}</h3>
                  <p className="text-sm text-gray-600">{program.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Jadwal <span className="text-green-600">Penerimaan</span>
            </h2>
            <p className="text-gray-600">Timeline pendaftaran peserta didik baru tahun ajaran 2024/2025</p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 to-emerald-500 hidden md:block"></div>

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="relative pl-0 md:pl-20">
                  {/* Timeline Dot */}
                  <div className={`absolute left-6 w-5 h-5 rounded-full border-4 border-white hidden md:block ${
                    item.status === 'active' ? 'bg-green-500' : 'bg-gray-300'
                  }`}></div>

                  <div className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border-2 ${
                    item.status === 'active' ? 'border-green-300' : 'border-gray-200'
                  }`}>
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          item.status === 'active' ? 'bg-green-100' : 'bg-gray-100'
                        }`}>
                          {item.status === 'active' ? (
                            <Clock className="w-6 h-6 text-green-600" />
                          ) : (
                            <Calendar className="w-6 h-6 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                          <p className="text-sm text-gray-500">{item.date}</p>
                        </div>
                      </div>
                      {item.status === 'active' && (
                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                          Sedang Berlangsung
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Jangan Lewatkan Kesempatan Ini!
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Daftarkan putra-putri Anda sekarang dan bergabunglah dengan keluarga besar MTsS Puncak Alai
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-5 bg-white text-green-600 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
              <span>Daftar Sekarang</span>
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="px-10 py-5 bg-transparent border-2 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-green-600 transition-all duration-300">
              Hubungi Kami
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">MTsS Puncak Alai</h3>
              </div>
              <p className="text-sm text-gray-400 mb-4">
                Madrasah Tsanawiyah Swasta Puncak Alai memberikan pendidikan berkualitas dengan nilai-nilai islami dan modern.
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="w-4 h-4 text-green-500" />
                  <span>Jl. Pendidikan No. 123, Puncak Alai</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="w-4 h-4 text-green-500" />
                  <span>+62 812-3456-7890</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="w-4 h-4 text-green-500" />
                  <span>info@mtsspuncakalai.sch.id</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Link Cepat</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-green-400 transition-colors">Tentang Kami</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Program</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Berita</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Galeri</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Informasi</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-green-400 transition-colors">PPDB</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Biaya Pendidikan</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Kontak</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>© {new Date().getFullYear()} MTsS Puncak Alai - Penerimaan Peserta Didik Baru. Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}