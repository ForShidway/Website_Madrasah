
// app/admin/page.tsx
'use client';

import { useAuth } from '@/src/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminDashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">Admin Dashboard</h1>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="container mx-auto p-8">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Selamat Datang! 🎉</h2>
          <div className="space-y-2">
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Nama:</strong> {user.displayName || 'Admin'}</p>
            <p><strong>Status:</strong> <span className="text-green-600 font-semibold">Akun Berhasil Terdaftar</span></p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold mb-2">Berita</h3>
            <p className="text-gray-600">Kelola berita sekolah</p>
            <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded w-full hover:bg-green-700">
              Lihat Berita
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold mb-2">PPDB</h3>
            <p className="text-gray-600">Kelola pendaftaran siswa</p>
            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700">
              Lihat Pendaftar
            </button>
          </div>

        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-bold mb-2">Kelola User</h3>
          <p className="text-gray-600">Lihat dan hapus user</p>
          <button 
            onClick={() => router.push('/admin/users')}
            className="mt-4 bg-orange-600 text-white px-4 py-2 rounded w-full hover:bg-orange-700"
          >
            Kelola User
          </button>
        </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold mb-2">Profil Sekolah</h3>
            <p className="text-gray-600">Edit profil sekolah</p>
            <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded w-full hover:bg-purple-700">
              Edit Profil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}