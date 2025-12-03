//src/components/admin/pages/AkunAdmin.tsx

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation'; // 👈 IMPORT ROUTER
import { Plus, Edit, Trash2, Search, Shield, RefreshCw, X } from 'lucide-react';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

const AkunAdmin = () => {
  const router = useRouter(); // 👈 INITIALIZE ROUTER
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Fetch users from API
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/admin/akun', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Gagal mengambil data users');
      }

      const data = await response.json();
      setUsers(data.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      setError(error instanceof Error ? error.message : 'Gagal memuat data');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔥 NAVIGATE TO TAMBAH PAGE
  const handleNavigateToAdd = () => {
    router.push('/admin/akun/tambah'); // 👈 ROUTING KE HALAMAN TAMBAH
  };

  // 🔥 NAVIGATE TO EDIT PAGE (Dynamic Route)
  const handleNavigateToEdit = (userId: number) => {
    router.push(`/admin/akun/edit/${userId}`); // 👈 ROUTING KE /admin/akun/edit/[id]
  };

  // Handle Delete
  const handleDeleteUser = async (userId: number, userName: string) => {
    if (!confirm(`Hapus user: ${userName}?\n\nData akan dihapus permanen!`)) {
      return;
    }

    setDeletingId(userId);

    try {
      const response = await fetch(`/api/admin/akun/${userId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Gagal menghapus user');
      }

      await fetchUsers();
      alert('User berhasil dihapus!');
    } catch (error) {
      console.error('Delete error:', error);
      alert(error instanceof Error ? error.message : 'Gagal menghapus user');
    } finally {
      setDeletingId(null);
    }
  };

  // Filter users
  const filteredUsers = users.filter(user => {
    const matchSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = filterRole === 'all' || user.role === filterRole;
    return matchSearch && matchRole;
  });

  // Stats
  const stats = {
    total: users.length,
    admin: users.filter(u => u.role === 'ADMIN').length,
    panitiaPpdb: users.filter(u => u.role === 'PANITIAPPDB').length,
    calonSiswa: users.filter(u => u.role === 'CALONSISWA').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
          <p className="mt-4 text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Kelola Akun</h1>
          <p className="text-gray-600 mt-2">Manajemen akun pengguna sistem</p>
        </div>
        <button
          onClick={fetchUsers}
          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          title="Refresh Data"
        >
          <RefreshCw className="w-4 h-4" />
          <span className="text-sm">Refresh</span>
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center justify-between">
          <span>{error}</span>
          <button
            onClick={() => setError(null)}
            className="text-red-700 hover:text-red-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Akun</p>
              <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Admin</p>
              <p className="text-3xl font-bold text-gray-800">{stats.admin}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Panitia PPDB</p>
              <p className="text-3xl font-bold text-gray-800">{stats.panitiaPpdb}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Shield className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-md">
        {/* Toolbar */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari nama atau email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex items-center gap-3">
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="all">Semua Role</option>
                <option value="ADMIN">Admin</option>
                <option value="PANITIAPPDB">Panitia PPDB</option>
                <option value="CALONSISWA">Calon Siswa</option>
                <option value="USER">User</option>
              </select>

              {/* 🔥 TOMBOL TAMBAH AKUN - ROUTING KE /admin/akun/tambah */}
              <button
                onClick={handleNavigateToAdd}
                className="bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Tambah Akun</span>
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">No</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Nama</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Role</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Terdaftar</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user, index) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-green-700 flex items-center justify-center text-white font-semibold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{user.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      user.role === 'ADMIN' 
                        ? 'bg-green-100 text-green-800'
                        : user.role === 'PANITIAPPDB'
                        ? 'bg-blue-100 text-blue-800'
                        : user.role === 'CALONSISWA'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(user.createdAt).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {/* 🔥 TOMBOL EDIT - ROUTING KE /admin/akun/edit?id={userId} */}
                      <button
                        onClick={() => handleNavigateToEdit(user.id)}
                        disabled={!user.id} 
                        className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.id, user.name)}
                        disabled={deletingId === user.id}
                        className={`p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors ${
                          deletingId === user.id ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {filteredUsers.length === 0 && !loading && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Shield className="w-16 h-16 mx-auto" />
              </div>
              <p className="text-gray-600 font-medium">Tidak ada akun ditemukan</p>
              <p className="text-gray-500 text-sm mt-1">
                {searchTerm || filterRole !== 'all' 
                  ? 'Coba ubah filter atau kata kunci pencarian'
                  : 'Belum ada akun yang terdaftar'
                }
              </p>
              {!searchTerm && filterRole === 'all' && (
                <button
                  onClick={handleNavigateToAdd}
                  className="mt-4 bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg inline-flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Akun Pertama</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Pagination */}
        {filteredUsers.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Menampilkan {filteredUsers.length} dari {users.length} akun
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AkunAdmin;