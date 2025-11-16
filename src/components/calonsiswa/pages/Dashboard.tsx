'use client';

import React from 'react';
import Layout from '../layout/Layout';
import { CheckCircle2, FileText, Users, Upload, ArrowRight, BookOpen, Trophy } from 'lucide-react';

const Dashboard: React.FC = (props) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Pagi';
    if (hour < 15) return 'Siang';
    if (hour < 18) return 'Sore';
    return 'Malam';
  };

  const registrationSteps = [
    {
      step: 1,
      title: 'Data Siswa',
      description: 'Isi data pribadi Anda lengkap dengan informasi kontak',
      icon: <Users className="w-8 h-8" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      step: 2,
      title: 'Data Orang Tua',
      description: 'Masukkan data orang tua atau wali Anda',
      icon: <Users className="w-8 h-8" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700'
    },
    {
      step: 3,
      title: 'Data Tambahan',
      description: 'Lengkapi data tambahan dan informasi prestasi',
      icon: <FileText className="w-8 h-8" />,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700'
    },
    {
      step: 4,
      title: 'Upload Dokumen',
      description: 'Unggah berkas pendaftaran yang diperlukan',
      icon: <Upload className="w-8 h-8" />,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700'
    }
  ];

  return (
    <Layout 
      activeMenu="dashboard"
      userName="Calon Siswa"
      status="pending"
    >
      <div className="space-y-4 pb-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg shadow p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-1">
                Selamat {getGreeting()}! 👋
              </h1>
              <p className="text-green-100 text-base">
                Kami senang Anda bergabung dengan proses pendaftaran kami
              </p>
              <p className="text-green-50 text-xs mt-1 opacity-90">
                Silakan lengkapi semua data pendaftaran Anda untuk melanjutkan proses seleksi
              </p>
            </div>
            <div className="text-4xl hidden lg:block opacity-20">📚</div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
            <p className="text-gray-500 text-xs font-medium">Status Pendaftaran</p>
            <p className="text-xl font-bold text-gray-800 mt-1">Dalam Proses</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
            <p className="text-gray-500 text-xs font-medium">Tahap Saat Ini</p>
            <p className="text-xl font-bold text-gray-800 mt-1">Step 1 dari 4</p>
          </div>
        </div>

        {/* Registration Flow with Circles */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">📋 Alur Pendaftaran</h2>
          
          <div className="space-y-3">
            {registrationSteps.map((item, index) => (
              <div key={item.step} className="flex items-start gap-3">
                {/* Circle and Line */}
                <div className="flex flex-col items-center">
                  {/* Circle */}
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${item.color} text-white font-bold flex items-center justify-center text-sm flex-shrink-0`}>
                    {item.step}
                  </div>
                  
                  {/* Line to next */}
                  {index < registrationSteps.length - 1 && (
                    <div className="w-0.5 h-12 bg-gray-300 mt-2"></div>
                  )}
                </div>

                {/* Content */}
                <div className={`${item.bgColor} rounded-lg p-3 flex-1 border border-gray-200 mt-0.5`}>
                  <h3 className={`font-bold text-sm ${item.textColor}`}>
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-xs mt-1">
                    {item.description}
                  </p>

                  {/* Status indicator */}
                  <div className="mt-2 flex items-center text-xs">
                    {item.step <= 1 ? (
                      <span className="text-yellow-600 font-medium">• Sedang Dikerjakan</span>
                    ) : item.step > 1 ? (
                      <span className="text-gray-500 font-medium">• Belum Dikerjakan</span>
                    ) : (
                      <span className="text-green-600 font-medium flex items-center">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Selesai
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <div className="text-2xl mb-2">ℹ️</div>
            <h3 className="font-bold text-blue-900 text-sm mb-1">Informasi Penting</h3>
            <p className="text-gray-700 text-xs">
              Pastikan semua data yang Anda masukkan akurat dan sesuai dengan dokumen asli.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <div className="text-2xl mb-2">✅</div>
            <h3 className="font-bold text-green-900 text-sm mb-1">Dokumen Lengkap</h3>
            <p className="text-gray-700 text-xs">
              Siapkan semua dokumen yang diperlukan sebelum melakukan upload.
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
            <div className="text-2xl mb-2">⏱️</div>
            <h3 className="font-bold text-orange-900 text-sm mb-1">Batas Waktu</h3>
            <p className="text-gray-700 text-xs">
              Selesaikan pendaftaran sebelum batas waktu yang ditentukan sekolah.
            </p>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-white rounded-lg shadow p-4 border-t-4 border-green-500">
          <h3 className="text-base font-bold text-gray-800 mb-3">💡 Tips Mengisi Formulir</h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold flex-shrink-0">1.</span>
              <span className="text-gray-700 text-xs">Isi semua data dengan jelas dan lengkap tanpa ada yang kosong</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold flex-shrink-0">2.</span>
              <span className="text-gray-700 text-xs">Gunakan huruf kapital untuk nama sesuai dokumen resmi</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold flex-shrink-0">3.</span>
              <span className="text-gray-700 text-xs">Upload dokumen dalam format PDF atau JPG dengan ukuran maksimal 5MB</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold flex-shrink-0">4.</span>
              <span className="text-gray-700 text-xs">Simpan draft Anda secara berkala untuk menghindari kehilangan data</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold flex-shrink-0">5.</span>
              <span className="text-gray-700 text-xs">Hubungi panitia jika ada kendala dalam proses pendaftaran</span>
            </li>
          </ul>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-4 text-white text-center">
          <h3 className="text-base font-bold mb-1">Siap Memulai?</h3>
          <p className="text-green-100 text-xs mb-2">
            Mulai lengkapi data Anda sekarang melalui menu di sebelah kiri
          </p>
          <div className="text-2xl">🚀</div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;