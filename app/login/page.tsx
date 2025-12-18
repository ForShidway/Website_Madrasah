// app/login/page.tsx
'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Mail, Lock, LogIn, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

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
        setError(result.error === 'CredentialsSignin' 
          ? 'Email atau password salah!' 
          : 'Gagal login, silakan coba lagi.'
        );
        setLoading(false);
        return;
      }

      const response = await fetch('/api/auth/me');
      const userData = await response.json();

      if (userData.user?.role === 'ADMIN' || userData.user?.role === 'PANITIAPPDB') {
        router.push('/admin/dashboard');
      } else if (userData.user?.role === 'CALONSISWA') {
        router.push('/calonsiswa/data-siswa');
      } else {
        router.push('/');
      }
      router.refresh();

    } catch (err) {
      setError('Terjadi kesalahan jaringan. Silakan coba lagi.');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex overflow-hidden bg-gray-50">
      {/* Gambar Kiri - Desktop Only */}
      <div className="hidden lg:flex lg:w-[63.5%] relative">
        <Image
          src="/gambarlogin.png"
          alt="MTsS Puncak Alai"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute bottom-10 left-10 text-white">
          <h1 className="text-5xl font-bold mb-2">MTsS Puncak Alai</h1>
          <p className="text-xl opacity-90">Generasi Qur'ani Berprestasi</p>
        </div>
      </div>

      {/* Form Login Kanan */}
      <div className="w-full lg:w-[36.5%] flex items-center justify-center p-5">
        <div className="w-full max-w-md">
          {/* Card Login Premium */}
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 lg:p-10 backdrop-blur-xl bg-opacity-95">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900">MTsS</h1>
              <h2 className="text-3xl font-bold text-green-700 mt-1">PUNCAK ALAI</h2>
              <p className="text-lg text-gray-700 mt-3 font-medium">Masuk ke Akun Anda</p>
              <p className="text-sm text-gray-500 mt-1">Akses sistem PPDB & akademik</p>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-center gap-3 animate-in slide-in-from-top duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  placeholder="Email Anda"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all text-gray-900 placeholder-gray-500 font-medium"
                  disabled={loading}
                  required
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all text-gray-900 placeholder-gray-500 font-medium"
                  disabled={loading}
                  required
                />
              </div>

              {/* Tombol Login */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span>Memproses...</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    <span>Masuk Sekarang</span>
                  </>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="mt-10 text-center text-xs text-gray-500">
              <p>© {new Date().getFullYear()} MTsS Puncak Alai - Tanah Datar</p>
              <p className="text-green-700 font-semibold mt-1">
                PPDB Online • Sistem Akademik • Generasi Qur'ani
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}