//app/api/pendaftaran/berhasil/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { CheckCircle } from 'lucide-react';

export default function PendaftaranBerhasil() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [noPendaftaran, setNoPendaftaran] = useState('');

  useEffect(() => {
    // Jika tidak ada session, redirect ke login
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  // Dalam implementasi nyata, Anda bisa mengambil noPendaftaran dari localStorage atau API
  // Untuk contoh ini, kita akan menggunakan nilai dummy

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <CheckCircle className="h-16 w-16 text-green-500" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Pendaftaran Berhasil!
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Terima kasih telah melakukan pendaftaran di MTsS Koto Laweh Puncak Alai
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Informasi Pendaftaran</h3>
              <div className="mt-2 bg-gray-50 p-4 rounded-md">
                <p className="text-sm text-gray-600">
                  Nomor Pendaftaran Anda:
                </p>
                <p className="text-lg font-bold text-green-600">
                  {/* Dalam implementasi nyata, ambil dari database */}
                  PPDB20241234
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900">Langkah Selanjutnya</h3>
              <ul className="mt-2 text-sm text-gray-600 list-disc list-inside space-y-1">
                <li>Simpan nomor pendaftaran Anda untuk proses verifikasi</li>
                <li>Panitia akan melakukan verifikasi data yang Anda kirimkan</li>
                <li>Hasil verifikasi akan diinformasikan melalui email atau nomor HP yang terdaftar</li>
                <li>Untuk informasi lebih lanjut, hubungi panitia PPDB</li>
              </ul>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => router.push('/calonsiswa/dashboard')}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                Kembali ke Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}