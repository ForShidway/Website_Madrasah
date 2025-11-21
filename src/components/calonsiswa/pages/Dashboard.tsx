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
  Circle, 
  Clock, 
  AlertCircle,
  LogOut,
  Home,
  FileCheck,
  Settings,
  HelpCircle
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

  useEffect(() => {
    // Redirect ke login jika tidak ada session
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  useEffect(() => {
    // Cek status pendaftaran dari localStorage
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

  const isAllCompleted = registrationStatus.dataSiswa && 
                        registrationStatus.dataOrangTua && 
                        registrationStatus.dataTambahan && 
                        registrationStatus.dokumen;

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null; // Akan redirect ke login
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-xl font-bold text-green-700">MTsS PPDB</h1>
              </div>
              <nav className="hidden md:ml-6 md:flex md:space-x-8">
                <Link href="/dashboard" className="inline-flex items-center px-1 pt-1 border-b-2 border-green-500 text-sm font-medium text-gray-900">
                  <Home className="w-4 h-4 mr-2" />
                  Dashboard
                </Link>
                <Link href="#" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
                  <FileCheck className="w-4 h-4 mr-2" />
                  Status Pendaftaran
                </Link>
                <Link href="#" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Bantuan
                </Link>
              </nav>
            </div>
            <div className="flex items-center">
              <div className="hidden md:ml-4 md:flex-shrink-0 md:flex md:items-center">
                <button
                  type="button"
                  className="bg-white p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  <span className="sr-only">View notifications</span>
                  <AlertCircle className="h-6 w-6" />
                </button>
                <div className="ml-3 relative">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <img className="h-8 w-8 rounded-full" src={session.user?.image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'} alt="" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-700">{session.user?.name}</p>
                      <p className="text-xs font-medium text-gray-500">{session.user?.email}</p>
                    </div>
                  </div>
                </div>
                <div className="ml-3">
                  <button
                    type="button"
                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-green-700 bg-green-100 hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    <LogOut className="w-4 h-4 mr-1" />
                    Keluar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg shadow-lg p-6 mb-8 text-white">
          <h1 className="text-2xl font-bold mb-2">Selamat Datang, {session.user?.name}!</h1>
          <p className="text-green-100">Silakan mengisi semua data dengan data yang benar untuk melanjutkan proses pendaftaran.</p>
        </div>

        {/* Progress Indicator */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Alur Pendaftaran</h2>
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200"></div>
            <div 
              className="absolute top-0 left-0 h-0.5 bg-green-500 transition-all duration-500"
              style={{ 
                width: `${(Object.values(registrationStatus).filter(Boolean).length / 4) * 100}%`,
                top: '20px'
              }}
            ></div>
            
            {/* Steps */}
            <div className="relative flex justify-between">
              {/* Step 1: Data Siswa */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 ${
                  registrationStatus.dataSiswa 
                    ? 'bg-green-500 text-white' 
                    : 'bg-white border-2 border-gray-300 text-gray-400'
                }`}>
                  {registrationStatus.dataSiswa ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>
                <span className="mt-2 text-xs font-medium text-gray-900 text-center">Data Siswa</span>
              </div>
              
              {/* Step 2: Data Orang Tua */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 ${
                  registrationStatus.dataOrangTua 
                    ? 'bg-green-500 text-white' 
                    : 'bg-white border-2 border-gray-300 text-gray-400'
                }`}>
                  {registrationStatus.dataOrangTua ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <Users className="w-5 h-5" />
                  )}
                </div>
                <span className="mt-2 text-xs font-medium text-gray-900 text-center">Data Orang Tua</span>
              </div>
              
              {/* Step 3: Data Tambahan */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 ${
                  registrationStatus.dataTambahan 
                    ? 'bg-green-500 text-white' 
                    : 'bg-white border-2 border-gray-300 text-gray-400'
                }`}>
                  {registrationStatus.dataTambahan ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </div>
                <span className="mt-2 text-xs font-medium text-gray-900 text-center">Data Tambahan</span>
              </div>
              
              {/* Step 4: Dokumen */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 ${
                  registrationStatus.dokumen 
                    ? 'bg-green-500 text-white' 
                    : 'bg-white border-2 border-gray-300 text-gray-400'
                }`}>
                  {registrationStatus.dokumen ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <Upload className="w-5 h-5" />
                  )}
                </div>
                <span className="mt-2 text-xs font-medium text-gray-900 text-center">Dokumen</span>
              </div>
            </div>
          </div>
          
          {/* Progress Status */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {isAllCompleted ? (
                <span className="text-green-600 font-medium">Semua data telah diisi. Anda dapat mengirimkan pendaftaran sekarang.</span>
              ) : (
                <span>Anda telah menyelesaikan {Object.values(registrationStatus).filter(Boolean).length} dari 4 langkah pendaftaran.</span>
              )}
            </p>
          </div>
        </div>

        {/* Registration Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Data Siswa Card */}
          <div className={`bg-white rounded-lg shadow-md overflow-hidden ${
            registrationStatus.dataSiswa ? 'border-l-4 border-green-500' : ''
          }`}>
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  registrationStatus.dataSiswa 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {registrationStatus.dataSiswa ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <User className="w-6 h-6" />
                  )}
                </div>
                <h3 className="ml-3 text-lg font-medium text-gray-900">Data Siswa</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Isi data diri calon peserta didik termasuk informasi pribadi, kontak, dan data akademis.
              </p>
              <Link 
                href="/pendaftaran/data-siswa"
                className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md ${
                  registrationStatus.dataSiswa
                    ? 'text-green-700 bg-green-100 hover:bg-green-200'
                    : 'text-white bg-green-600 hover:bg-green-700'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500`}
              >
                {registrationStatus.dataSiswa ? 'Lihat Data' : 'Isi Data'}
              </Link>
            </div>
          </div>

          {/* Data Orang Tua Card */}
          <div className={`bg-white rounded-lg shadow-md overflow-hidden ${
            registrationStatus.dataOrangTua ? 'border-l-4 border-green-500' : ''
          }`}>
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  registrationStatus.dataOrangTua 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {registrationStatus.dataOrangTua ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <Users className="w-6 h-6" />
                  )}
                </div>
                <h3 className="ml-3 text-lg font-medium text-gray-900">Data Orang Tua</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Isi data orang tua/wali calon peserta didik termasuk informasi pekerjaan dan kontak.
              </p>
              <Link 
                href="/pendaftaran/data-orang-tua"
                className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md ${
                  registrationStatus.dataOrangTua
                    ? 'text-green-700 bg-green-100 hover:bg-green-200'
                    : 'text-white bg-green-600 hover:bg-green-700'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500`}
              >
                {registrationStatus.dataOrangTua ? 'Lihat Data' : 'Isi Data'}
              </Link>
            </div>
          </div>

          {/* Data Tambahan Card */}
          <div className={`bg-white rounded-lg shadow-md overflow-hidden ${
            registrationStatus.dataTambahan ? 'border-l-4 border-green-500' : ''
          }`}>
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  registrationStatus.dataTambahan 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {registrationStatus.dataTambahan ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <FileText className="w-6 h-6" />
                  )}
                </div>
                <h3 className="ml-3 text-lg font-medium text-gray-900">Data Tambahan</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Isi informasi tambahan seperti jarak rumah ke sekolah, transportasi, dan prestasi.
              </p>
              <Link 
                href="/pendaftaran/data-tambahan"
                className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md ${
                  registrationStatus.dataTambahan
                    ? 'text-green-700 bg-green-100 hover:bg-green-200'
                    : 'text-white bg-green-600 hover:bg-green-700'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500`}
              >
                {registrationStatus.dataTambahan ? 'Lihat Data' : 'Isi Data'}
              </Link>
            </div>
          </div>

          {/* Dokumen Card */}
          <div className={`bg-white rounded-lg shadow-md overflow-hidden ${
            registrationStatus.dokumen ? 'border-l-4 border-green-500' : ''
          }`}>
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  registrationStatus.dokumen 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {registrationStatus.dokumen ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <Upload className="w-6 h-6" />
                  )}
                </div>
                <h3 className="ml-3 text-lg font-medium text-gray-900">Dokumen</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Upload dokumen yang diperlukan seperti ijazah, SKHU, akta kelahiran, dan lainnya.
              </p>
              <Link 
                href="/pendaftaran/dokumen"
                className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md ${
                  registrationStatus.dokumen
                    ? 'text-green-700 bg-green-100 hover:bg-green-200'
                    : 'text-white bg-green-600 hover:bg-green-700'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500`}
              >
                {registrationStatus.dokumen ? 'Lihat Dokumen' : 'Upload Dokumen'}
              </Link>
            </div>
          </div>
        </div>

        {/* Action Button */}
        {isAllCompleted && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <h3 className="text-lg font-medium text-green-800 mb-2">Semua Data Telah Dilengkapi!</h3>
            <p className="text-green-700 mb-4">Anda sekarang dapat mengirimkan pendaftaran untuk proses verifikasi.</p>
            <Link 
              href="/pendaftaran/dokumen"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Kirim Pendaftaran
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}