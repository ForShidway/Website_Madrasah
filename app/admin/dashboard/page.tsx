// app/admin/dashboard/page.tsx
'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Jika loading
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <svg className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Jika tidak ada session (tidak mungkin karena dilindungi middleware)
  if (!session) {
    router.push('/login');
    return null;
  }

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/login' });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">Admin Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Welcome,</p>
              <p className="font-semibold text-gray-800">{session.user?.name}</p>
              <p className="text-xs text-gray-500">Role: {session.user?.role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="container mx-auto p-8">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Selamat Datang! 🎉</h2>
          <div className="space-y-2">
            <p><strong>Email:</strong> {session.user?.email}</p>
            <p><strong>Nama:</strong> {session.user?.name}</p>
            <p><strong>Role:</strong> <span className="text-green-600 font-semibold">{session.user?.role}</span></p>
            <p><strong>Status:</strong> <span className="text-green-600 font-semibold">✅ Login Berhasil</span></p>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold mb-2">Berita</h3>
            <p className="text-gray-600 mb-4">Kelola berita sekolah</p>
            <button className="bg-green-600 text-white px-4 py-2 rounded w-full hover:bg-green-700">
              Lihat Berita
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold mb-2">PPDB</h3>
            <p className="text-gray-600 mb-4">Kelola pendaftaran siswa</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700">
              Lihat Pendaftar
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold mb-2">Profil Sekolah</h3>
            <p className="text-gray-600 mb-4">Edit profil sekolah</p>
            <button className="bg-purple-600 text-white px-4 py-2 rounded w-full hover:bg-purple-700">
              Edit Profil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}