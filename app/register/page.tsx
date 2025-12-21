// app/register/page.tsx
'use client';

import { useState, useRef, KeyboardEvent } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { User, Mail, Lock, LogIn, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

// Komponen PageWrapper untuk layout utama, disamakan dengan halaman login
const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="fixed inset-0 flex items-center justify-center p-6 bg-gradient-to-b from-white to-green-100">
    {children}
  </div>
);

// Komponen FormContent untuk isi form
const FormContent = ({
  name,
  email,
  password,
  passwordConfirm,
  error,
  loading,
  handleRegister,
  setName,
  setEmail,
  setPassword,
  setPasswordConfirm,
}: {
  name: string;
  email: string;
  password: string;
  passwordConfirm: string;
  error: string;
  loading: boolean;
  handleRegister: (e: React.FormEvent) => Promise<void>;
  setName: (value: string) => void;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  setPasswordConfirm: (value: string) => void;
}) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const passwordConfirmRef = useRef<HTMLInputElement>(null);

  const handleNameKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      emailRef.current?.focus();
    }
  };

  const handleEmailKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      passwordRef.current?.focus();
    }
  };
  
  const handlePasswordKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      passwordConfirmRef.current?.focus();
    }
  };

  return (
    <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
    >
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100 p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-emerald-700">Daftar Akun Baru</h2>
              <p className="text-gray-600 mt-2">Untuk Calon Siswa MTsS Puncak Alai</p>
            </div>
            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-center gap-3">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                  <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Nama Lengkap "
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={handleNameKeyDown}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                  disabled={loading}
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  ref={emailRef}
                  type="email"
                  placeholder="Email Aktif"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleEmailKeyDown}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                  disabled={loading}
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  ref={passwordRef}
                  type="password"
                  placeholder="Buat Password (min. 6 karakter)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handlePasswordKeyDown}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                  disabled={loading}
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  ref={passwordConfirmRef}
                  type="password"
                  placeholder="Konfirmasi Password Anda"
                  value={passwordConfirm}
                  onChange={(e) => setPasswordConfirm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                  disabled={loading}
                />
              </div>

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3">
                {loading ? <><Loader2 className="w-6 h-6 animate-spin" /> Mendaftar...</> : <><LogIn className="w-5 h-5" /> Buat Akun</>}
              </motion.button>
            </form>

            <p className="text-center mt-4 text-sm text-gray-600">
              Sudah punya akun?{' '}
              <Link href="/logincalon" className="text-emerald-600 font-semibold hover:underline">
                Login di sini
              </Link>
            </p>

            <div className="mt-8 text-center text-xs text-gray-500">
              <p>© {new Date().getFullYear()} MTsS Puncak Alai - Tanah Datar</p>
            </div>
        </div>
    </motion.div>
  );
};


export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!name || !email || !password || !passwordConfirm) {
      setError('Semua kolom harus diisi!');
      setLoading(false);
      return;
    }
    if (password !== passwordConfirm) {
      setError('Password dan konfirmasi password tidak cocok!');
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      setError('Password minimal 6 karakter!');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Gagal mendaftar, email mungkin sudah digunakan.');
        setLoading(false);
        return;
      }
      
      // Setelah berhasil mendaftar, langsung login
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Berhasil mendaftar, namun gagal login otomatis. Silakan login manual.');
        setLoading(false);
        setTimeout(() => router.push('/logincalon'), 2000);
        return;
      }
      
      // Jika login berhasil, arahkan ke dashboard
      router.push('/calonsiswa/dashboard');
      router.refresh();

    } catch (err) {
      setError('Terjadi kesalahan jaringan. Silakan coba lagi.');
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <FormContent
        name={name}
        email={email}
        password={password}
        passwordConfirm={passwordConfirm}
        error={error}
        loading={loading}
        handleRegister={handleRegister}
        setName={setName}
        setEmail={setEmail}
        setPassword={setPassword}
        setPasswordConfirm={setPasswordConfirm}
      />
    </PageWrapper>
  );
}