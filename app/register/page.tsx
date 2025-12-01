// app/register/page.tsx
'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { User, Mail, Lock, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

// Komponen PageWrapper dipindahkan ke luar
const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="fixed inset-0 overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
    <Image
      src="/background.jpg"
      alt="MTsS Puncak Alai"
      fill
      className="object-cover -z-10"
      quality={90}
      priority
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-black/30 to-black/20" />
    <div className="absolute inset-0 -z-10 pointer-events-none">
      <div className="absolute top-10 left-10 w-96 h-96 bg-white/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-white/15 rounded-full blur-3xl" />
    </div>
    <div className="flex items-center justify-center min-h-screen px-4">
      {children}
    </div>
  </div>
);

// Dibuat komponen Form terpisah yang menerima props
const RegisterForm = ({
  name,
  email,
  password,
  error,
  loading,
  handleRegister,
  setName,
  setEmail,
  setPassword,
}: {
  name: string;
  email: string;
  password: string;
  error: string;
  loading: boolean;
  handleRegister: (e: React.FormEvent) => Promise<void>;
  setName: (value: string) => void;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
}) => (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-md"
    >
      <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-gray-200/60 p-8 lg:p-10">

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-emerald-700">Daftar Akun Baru</h2>
          <p className="text-gray-600 mt-2">Calon Siswa • MTsS Puncak Alai</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-center gap-3"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            {error}
          </motion.div>
        )}

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Nama Lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              disabled={loading}
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="email"
              placeholder="Email Anda"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              disabled={loading}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="password"
              placeholder="Password (min. 6 karakter)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              disabled={loading}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Mendaftar...
              </>
            ) : (
              'Daftar Sekarang'
            )}
          </motion.button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-600">
          Sudah punya akun?{' '}
          <Link
            href="/logincalon"
            className="text-emerald-600 font-semibold hover:underline"
          >
            Login di sini
          </Link>
        </p>

      </div>
    </motion.div>
);


export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!name || !email || !password) {
      setError('Semua field harus diisi!');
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
        setError(data.error || 'Gagal mendaftar');
        setLoading(false);
        return;
      }

      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setTimeout(() => router.push('/login/calonsiswa'), 1500);
        return;
      }

      setTimeout(() => {
        router.push('/calonsiswa/data-siswa');
        router.refresh();
      }, 1000);

    } catch (err) {
      setError('Terjadi kesalahan jaringan. Coba lagi.');
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <RegisterForm
        name={name}
        email={email}
        password={password}
        error={error}
        loading={loading}
        handleRegister={handleRegister}
        setName={setName}
        setEmail={setEmail}
        setPassword={setPassword}
      />
    </PageWrapper>
  );
}