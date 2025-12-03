// src/components/admin/pages/EditAkun.tsx
'use client';

import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, User, Mail, Lock, Shield, Eye, EyeOff, Loader } from 'lucide-react';

interface UserData {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function EditAkun() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id as string; // Get userId from URL

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    password: '',
    confirmPassword: '',
  });

  const [initialUserData, setInitialUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // Fungsi untuk mengambil data user dari API
    const fetchUserData = async () => {
      if (!userId) {
        setError('ID User tidak valid.');
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        const response = await fetch(`/api/admin/akun/${userId}`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || 'Gagal mengambil data user.');
        }

        const user = result.user;
        setInitialUserData(user);
        setFormData({
          name: user.name,
          email: user.email,
          role: user.role,
          password: '',
          confirmPassword: '',
        });

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Terjadi kesalahan tidak diketahui.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Validasi password jika diisi
    if (formData.password) {
      if (formData.password.length < 6) {
        setError('Password baru minimal harus 6 karakter.');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Password dan konfirmasi password tidak cocok.');
        return;
      }
    }

    setSubmitting(true);

    try {
      const payload: { name: string; email: string; role: string; password?: string } = {
        name: formData.name,
        email: formData.email,
        role: formData.role,
      };

      // Hanya kirim password jika diisi
      if (formData.password.trim() !== '') {
        payload.password = formData.password;
      }

      const response = await fetch(`/api/admin/akun/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Gagal mengupdate akun.');
      }

      setSuccess('Akun berhasil diupdate! Mengalihkan...');
      
      // Redirect kembali ke halaman daftar akun setelah 2 detik
      setTimeout(() => {
        router.push('/admin/akun');
        router.refresh(); // Memastikan data baru di-fetch di halaman /admin/akun
      }, 2000);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengupdate akun.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center">
        <Loader className="w-12 h-12 animate-spin text-green-700" />
        <p className="mt-4 text-gray-600">Memuat data user...</p>
      </div>
    );
  }
  
  // Jika error terjadi saat loading awal
  if (error && !initialUserData) {
    return (
      <div className="max-w-4xl mx-auto bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
        <p className="font-semibold">Error</p>
        <p>{error}</p>
        <button
          onClick={() => router.push('/admin/akun')}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Kembali ke Daftar Akun
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <button onClick={() => router.push('/admin/akun')} className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-4">
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali</span>
        </button>
        <h1 className="text-3xl font-bold text-gray-800">Edit Akun</h1>
        <p className="text-gray-600 mt-2">Perbarui informasi untuk akun: <span className="font-semibold">{initialUserData?.email}</span></p>
      </div>

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg mb-6">
          <p className="font-semibold">{success}</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6">
          <p className="font-semibold">{error}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg">
        <div className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" required disabled={submitting} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" required disabled={submitting} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Role / Hak Akses</label>
            <div className="relative">
              <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select name="role" value={formData.role} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" required disabled={submitting}>
                <option value="ADMIN">Admin</option>
                <option value="PANITIAPPDB">Panitia PPDB</option>
                <option value="CALONSISWA">Calon Siswa</option>
                <option value="USER">User</option>
              </select>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-sm font-semibold text-gray-700">Ubah Password (Opsional)</h3>
            <p className="text-xs text-gray-500 mt-1">Kosongkan jika tidak ingin mengubah password.</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password Baru</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" disabled={submitting} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
           {formData.password && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Konfirmasi Password Baru</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input type={showPassword ? 'text' : 'password'} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" disabled={submitting} />
              </div>
            </div>
          )}
        </div>
        <div className="px-8 py-6 bg-gray-50 border-t border-gray-200 rounded-b-xl flex items-center justify-end">
          <button type="submit" disabled={submitting || loading} className="px-8 py-3 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-lg flex items-center space-x-2 disabled:opacity-50">
            {submitting ? <Loader className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            <span>{submitting ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
