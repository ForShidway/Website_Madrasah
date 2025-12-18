'use client';

import { useState, useRef, KeyboardEvent } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Mail, Lock, LogIn, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

// Komponen PageWrapper dipindahkan ke luar
const PageWrapper = ({ children }: { children: React.ReactNode }) => (
   <div className="fixed inset-0 flex overflow-hidden bg-gray-50">
    <div className="hidden lg:flex lg:w-[60%] relative">
      <Image src="/backgroudlogin.jpg" alt="Background Login" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-emerald-700/50 backdrop-blur-[1px]" />
      <div className="absolute w-72 h-72 bg-white/20 rounded-full blur-3xl top-10 -left-10" />
      <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl bottom-20 right-10" />
      <div className="absolute bottom-16 left-14 text-white drop-shadow-lg">
        <h1 className="text-6xl font-bold">MTsS Puncak Alai</h1>
        <p className="text-2xl opacity-95 mt-2">Generasi Qur’ani Berprestasi</p>
      </div>
    </div>
    <div className="w-full lg:w-[40%] flex items-center justify-center p-6">
      {children}
    </div>
  </div>
);

// Komponen FormContent dipindahkan ke luar dan menerima props
const FormContent = ({
  email,
  password,
  error,
  loading,
  handleLogin,
  setEmail,
  setPassword,
}: {
  email: string;
  password: string;
  error: string;
  loading: boolean;
  handleLogin: (e: React.FormEvent) => Promise<void>;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
}) => {
  const passwordRef = useRef<HTMLInputElement>(null);

  const handleEmailKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      passwordRef.current?.focus();
    }
  };

  return (
    <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
    >
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100 p-10">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-emerald-700">Login Calon Siswa</h2>
              <p className="text-gray-600 mt-2">Akses formulir & kelola data pendaftaran Anda</p>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-center gap-3">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                  <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  type="email" 
                  placeholder="Email Anda" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleEmailKeyDown}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                  disabled={loading} 
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  ref={passwordRef}
                  type="password" 
                  placeholder="Password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                  disabled={loading} 
                />
              </div>

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3">
                {loading ? <><Loader2 className="w-6 h-6 animate-spin" /> Memproses...</> : <><LogIn className="w-5 h-5" /> Masuk Sekarang</>}
              </motion.button>
            </form>

            <p className="text-center mt-6 text-sm text-gray-600">
              Belum punya akun?{' '}
              <Link href="/register" className="text-emerald-600 font-semibold hover:underline">
                Daftar Sekarang
              </Link>
            </p>

            <div className="mt-10 text-center text-xs text-gray-500">
              <p>© {new Date().getFullYear()} MTsS Puncak Alai - Tanah Datar</p>
              <p className="text-emerald-700 font-semibold mt-1">PPDB Online • Sistem Akademik</p>
            </div>
        </div>
    </motion.div>
  );
};

export default function LoginCalonSiswaPage() {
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
        setError(
          result.error === 'CredentialsSignin'
            ? 'Email atau password salah!'
            : 'Gagal login, silakan coba lagi.'
        );
        setLoading(false);
        return;
      }

      const response = await fetch('/api/auth/me');
      const userData = await response.json();

      if (userData.user?.role === 'CALONSISWA') {
        router.push('/calonsiswa/dashboard');
      } else if (userData.user?.role === 'ADMIN' || userData.user?.role === 'PANITIAPPDB') {
        router.push('/admin/dashboard');
      } else {
        router.push('/');
      }

    } catch (err) {
      setError('Terjadi kesalahan jaringan. Silakan coba lagi.');
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
        <FormContent
          email={email}
          password={password}
          error={error}
          loading={loading}
          handleLogin={handleLogin}
          setEmail={setEmail}
          setPassword={setPassword}
        />
    </PageWrapper>
  );
}
