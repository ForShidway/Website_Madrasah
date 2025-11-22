// app/dashboard/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Users, 
  FileText, 
  Upload, 
  CheckCircle, 
  LogOut,
  Home,
  FileCheck,
  Bell,
  Menu,
  X,
  ChevronRight,
  Calendar,
  Clock,
  Award
} from 'lucide-react';
import Link from 'next/link';

interface RegistrationStatus {
  dataSiswa: boolean;
  dataOrangTua: boolean;
  dataTambahan: boolean;
  dokumen: boolean;
}

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [registrationStatus, setRegistrationStatus] = useState<RegistrationStatus>({
    dataSiswa: false,
    dataOrangTua: false,
    dataTambahan: false,
    dokumen: false
  });
  const [isLoading, setIsLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') {
      const dataSiswa = localStorage.getItem('dataSiswa');
      const dataOrangTua = localStorage.getItem('dataOrangTua');
      const dataTambahan = localStorage.getItem('dataTambahan');
      const dataDokumen = localStorage.getItem('dataDokumen');

      setRegistrationStatus({
        dataSiswa: !!dataSiswa,
        dataOrangTua: !!dataOrangTua,
        dataTambahan: !!dataTambahan,
        dokumen: !!dataDokumen
      });
      setIsLoading(false);
    }
  }, [status]);

  const completedSteps = Object.values(registrationStatus).filter(Boolean).length;
  const progressPercentage = (completedSteps / 4) * 100;
  const isAllCompleted = completedSteps === 4;

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-green-200 border-t-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const steps = [
    {
      id: 'dataSiswa',
      title: 'Data Siswa',
      description: 'Informasi pribadi dan akademis calon siswa',
      icon: User,
      completed: registrationStatus.dataSiswa,
      href: '/pendaftaran/data-siswa',
      color: 'blue'
    },
    {
      id: 'dataOrangTua',
      title: 'Data Orang Tua',
      description: 'Informasi orang tua/wali dan kontak',
      icon: Users,
      completed: registrationStatus.dataOrangTua,
      href: '/pendaftaran/data-orang-tua',
      color: 'purple'
    },
    {
      id: 'dataTambahan',
      title: 'Data Tambahan',
      description: 'Jarak rumah, transportasi, dan prestasi',
      icon: FileText,
      completed: registrationStatus.dataTambahan,
      href: '/pendaftaran/data-tambahan',
      color: 'orange'
    },
    {
      id: 'dokumen',
      title: 'Upload Dokumen',
      description: 'Ijazah, SKHU, akta kelahiran, dll',
      icon: Upload,
      completed: registrationStatus.dokumen,
      href: '/pendaftaran/dokumen',
      color: 'pink'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  MTsS PPDB
                </h1>
              </div>
              
              {/* Desktop Navigation */}
              <nav className="hidden md:ml-8 md:flex md:space-x-6">
                <Link href="/dashboard" className="inline-flex items-center px-3 py-2 text-sm font-medium text-green-600 bg-green-50 rounded-lg">
                  <Home className="w-4 h-4 mr-2" />
                  Dashboard
                </Link>
                <Link href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all">
                  <FileCheck className="w-4 h-4 mr-2" />
                  Status
                </Link>
              </nav>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              {/* Notification */}
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
                <Bell className="w-5 h-5" />
              </button>

              {/* User Info - Desktop */}
              <div className="hidden md:flex items-center space-x-3">
                <img 
                  className="h-10 w-10 rounded-full ring-2 ring-green-500 ring-offset-2" 
                  src={session.user?.image || `https://ui-avatars.com/api/?name=${session.user?.name}&background=10b981&color=fff`} 
                  alt={session.user?.name || 'User'} 
                />
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-900">{session.user?.name}</p>
                  <p className="text-xs text-gray-500">Calon Siswa</p>
                </div>
              </div>

              {/* Logout Button - Desktop */}
              <button className="hidden md:inline-flex items-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-all">
                <LogOut className="w-4 h-4 mr-2" />
                Keluar
              </button>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="flex items-center space-x-3 px-4 py-3 mb-3 bg-gray-50 rounded-lg">
                <img 
                  className="h-10 w-10 rounded-full ring-2 ring-green-500" 
                  src={session.user?.image || `https://ui-avatars.com/api/?name=${session.user?.name}&background=10b981&color=fff`} 
                  alt={session.user?.name || 'User'} 
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{session.user?.name}</p>
                  <p className="text-xs text-gray-500">{session.user?.email}</p>
                </div>
              </div>
              <nav className="space-y-2">
                <Link href="/dashboard" className="flex items-center px-4 py-2 text-sm font-medium text-green-600 bg-green-50 rounded-lg">
                  <Home className="w-4 h-4 mr-3" />
                  Dashboard
                </Link>
                <Link href="#" className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
                  <FileCheck className="w-4 h-4 mr-3" />
                  Status Pendaftaran
                </Link>
                <button className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg">
                  <LogOut className="w-4 h-4 mr-3" />
                  Keluar
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Card */}
        <div className="relative overflow-hidden bg-gradient-to-r from-green-600 via-green-500 to-blue-600 rounded-2xl shadow-xl p-8 mb-8">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white/10 rounded-full"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Selamat Datang, {session.user?.name?.split(' ')[0]}! 👋
                </h1>
                <p className="text-green-100 text-lg">
                  Mari lengkapi data pendaftaran Anda
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-4 text-center">
                <div className="text-3xl font-bold text-white">{completedSteps}/4</div>
                <div className="text-sm text-green-100 mt-1">Tahap Selesai</div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Progress Pendaftaran</h2>
            <span className="text-sm font-semibold text-green-600 bg-green-100 px-4 py-2 rounded-full">
              {progressPercentage.toFixed(0)}% Selesai
            </span>
          </div>

          {/* Progress Bar */}
          <div className="relative mb-8">
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Steps Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.id}
                  className={`relative p-6 rounded-xl border-2 transition-all duration-300 ${
                    step.completed
                      ? 'bg-green-50 border-green-500 shadow-md'
                      : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-md'
                  }`}
                >
                  {/* Step Number */}
                  <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    step.completed
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 text-gray-400'
                  }`}>
                    {step.completed ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-xs text-gray-500 mb-4 line-clamp-2">{step.description}</p>

                  <Link
                    href={step.href}
                    className={`inline-flex items-center text-sm font-medium ${
                      step.completed
                        ? 'text-green-600 hover:text-green-700'
                        : 'text-blue-600 hover:text-blue-700'
                    }`}
                  >
                    {step.completed ? 'Lihat Data' : 'Isi Data'}
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Quick Info Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="ml-3 font-semibold text-gray-900">Batas Pendaftaran</h3>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">31 Desember 2024</p>
            <p className="text-sm text-gray-500">Pastikan semua data terisi sebelum batas waktu</p>
          </div>

          {/* Status Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="ml-3 font-semibold text-gray-900">Status Verifikasi</h3>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">
              {isAllCompleted ? 'Siap Dikirim' : 'Belum Lengkap'}
            </p>
            <p className="text-sm text-gray-500">
              {isAllCompleted ? 'Data sudah dapat dikirim' : `${4 - completedSteps} tahap tersisa`}
            </p>
          </div>

          {/* Help Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="ml-3 font-semibold text-gray-900">Butuh Bantuan?</h3>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              Hubungi admin jika mengalami kesulitan
            </p>
            <button className="text-sm font-medium text-orange-600 hover:text-orange-700">
              Kontak Admin →
            </button>
          </div>
        </div>

        {/* Completion Action */}
        {isAllCompleted && (
          <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl shadow-xl p-8 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Selamat! Data Sudah Lengkap 🎉
            </h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Semua tahap pendaftaran telah selesai. Klik tombol di bawah untuk mengirimkan pendaftaran Anda ke panitia untuk proses verifikasi.
            </p>
            <Link
              href="/pendaftaran/review"
              className="inline-flex items-center px-8 py-4 bg-white text-green-600 font-semibold rounded-xl hover:bg-green-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Kirim Pendaftaran
              <ChevronRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-lg border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            © 2024 MTsS Puncak Alai. Semua hak dilindungi.
          </p>
        </div>
      </footer>
    </div>
  );
}