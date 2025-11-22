// app/login/page.tsx
'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // ===== LOGIN EMAIL/PASSWORD =====
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Email dan password harus diisi!');
      setLoading(false);
      return;
    }

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
        setLoading(false);
        return;
      }

      console.log('✅ Login berhasil!');
      
      // Ambil data user untuk menentukan redirect
      const response = await fetch('/api/auth/me');
      const userData = await response.json();
      
      if (userData.user?.role === 'ADMIN' || userData.user?.role === 'PANITIAPPDB') {
        router.push('/admin/dashboard');
      } else if (userData.user?.role === 'CALONSISWA') {
        router.push('/calonsiswa/data-siswa');
      } else {
        router.push('/'); // Redirect default
      }
      
      router.refresh();
      
    } catch (err: any) {
      console.error('❌ Error login:', err);
      setError('Gagal login. Silakan coba lagi.');
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden">
      {/* Bagian Kiri - Gambar */}
      <div className="hidden md:flex md:w-1/2 lg:w-[63.5%] relative">
        <Image
          src="/gambarlogin.png"
          alt="MTsS Puncak Alai"
          fill
          className="object-cover"
          priority
        />
        {/* Optional: Overlay gelap untuk kontras */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Bagian Kanan - Form Login */}
      <div className="w-full md:w-1/2 lg:w-[36.5%] flex items-center justify-center bg-white p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-md px-4 sm:px-0">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">MTsS</h1>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">PUNCAK ALAI</h2>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">MASUK KE AKUN ANDA</h3>
            <p className="text-xs sm:text-sm text-gray-600">Silahkan Masuk untuk Mengakses System</p>
          </div>

          {/* Pesan Error */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm">
              <strong>Error:</strong> {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 sm:space-y-6">
            {/* Input Email */}
            <div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <input
                  id="email"
                  type="email"
                  placeholder="E-mail Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-2.5 sm:py-3 border-2 border-green-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 text-sm sm:text-base"
                  disabled={loading}
                  required
                />
              </div>
            </div>

            {/* Input Password */}
            <div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                <input
                  id="password"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-2.5 sm:py-3 border-2 border-green-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 text-sm sm:text-base"
                  disabled={loading}
                  required
                />
              </div>
            </div>

            {/* Tombol Login */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full text-white py-2.5 sm:py-3 rounded-lg font-semibold text-base sm:text-lg transition duration-200 ${
                loading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-green-700 hover:bg-green-800 active:bg-green-900'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Login...
                </span>
              ) : (
                'Login'
              )}
            </button>
          </form>

          {/* Info Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-600">
              © 2023 SMAN I SALIMPAUNG. Hak Cipta Dilindungi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}