// //src/components/admin/pages/BeritaAdmin.tsx

// 'use client';

// import { useState, useEffect } from 'react';
// import { useSession } from 'next-auth/react';
// import { Plus, Edit, Trash2, Image as ImageIcon } from 'lucide-react';
// import { useRouter } from 'next/navigation';

// interface Berita {
//   id: number;
//   judul: string;
//   isiBerita: string;
//   gambar: string;
//   dokumenPdf: string;
//   tanggal: string;
// }

// const BeritaAdmin = () => {
//   const router = useRouter();
//   const { data: session, status } = useSession();
//   const [beritas, setBeritas] = useState<Berita[]>([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch berita dari API
//   const fetchBeritas = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch('/api/berita');
//       const result = await response.json();
      
//       if (result.success) {
//         setBeritas(result.data);
//       }
//     } catch (error) {
//       console.error('Error fetching beritas:', error);
//       alert('Gagal mengambil data berita');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (status === 'authenticated') {
//       fetchBeritas();
//     }
//   }, [status]);

//   const handleTambahBerita = () => {
//     router.push('/admin/berita/tambah');
//   };

//   const handleEditBerita = (id: number) => {
//     router.push(`/admin/berita/edit/${id}`);
//   };

//   const handleHapusBerita = async (id: number) => {
//     if (!confirm('Yakin ingin menghapus berita ini?')) return;

//     try {
//       const response = await fetch(`/api/berita?id=${id}`, {
//         method: 'DELETE',
//       });

//       const result = await response.json();

//       if (result.success) {
//         alert('Berita berhasil dihapus!');
//         fetchBeritas(); // Refresh data
//       } else {
//         alert('Gagal menghapus berita: ' + result.message);
//       }
//     } catch (error) {
//       console.error('Error deleting berita:', error);
//       alert('Terjadi kesalahan saat menghapus berita');
//     }
//   };

//   const stripHtml = (html: string) => {
//     const tmp = document.createElement('div');
//     tmp.innerHTML = html;
//     return tmp.textContent || tmp.innerText || '';
//   };

//   if (status === 'loading') {
//     return (
//       <div className="w-full flex items-center justify-center min-h-screen">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
//           <p className="text-gray-600">Memeriksa status login...</p>
//         </div>
//       </div>
//     );
//   }

//   if (status === 'unauthenticated') {
//     return (
//       <div className="w-full flex flex-col items-center justify-center min-h-screen text-center p-8">
//         <div className="text-6xl mb-4">🔒</div>
//         <h1 className="text-3xl font-bold text-gray-800 mb-2">Akses Ditolak</h1>
//         <p className="text-gray-600 mb-6">Anda harus login untuk mengakses halaman ini.</p>
//         <button
//           onClick={() => router.push('/login')}
//           className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg"
//         >
//           Pergi ke Halaman Login
//         </button>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="w-full flex items-center justify-center min-h-screen">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
//           <p className="text-gray-600">Memuat data berita...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full">
//       {/* Page Header */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-800">Manajemen Berita</h1>
//           <p className="text-gray-600 mt-1">Kelola berita dan pengumuman sekolah</p>
//         </div>
//         <button
//           onClick={handleTambahBerita}
//           className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all flex items-center space-x-2"
//         >
//           <Plus className="w-5 h-5" />
//           <span>Tambah Berita</span>
//         </button>
//       </div>

//       {/* Tabel Berita */}
//       <div className="bg-white rounded-lg shadow-md overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   ID
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Gambar
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Judul
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Tanggal
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Aksi
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {beritas.map((berita) => (
//                 <tr key={berita.id} className="hover:bg-gray-50">
//                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                     {berita.id}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     {berita.gambar ? (
//                       <img 
//                         src={berita.gambar} 
//                         alt={berita.judul}
//                         className="w-16 h-16 object-cover rounded"
//                       />
//                     ) : (
//                       <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
//                         <ImageIcon className="w-6 h-6 text-gray-400" />
//                       </div>
//                     )}
//                   </td>
//                   <td className="px-6 py-4">
//                     <div className="text-sm font-medium text-gray-900">{berita.judul}</div>
//                     <div className="text-sm text-gray-500">
//                       {stripHtml(berita.isiBerita).substring(0, 60)}...
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                     {new Date(berita.tanggal).toLocaleDateString('id-ID')}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
//                     <button
//                       onClick={() => handleEditBerita(berita.id)}
//                       className="text-blue-600 hover:text-blue-900 inline-flex items-center space-x-1"
//                     >
//                       <Edit className="w-4 h-4" />
//                       <span>Edit</span>
//                     </button>
//                     <button
//                       onClick={() => handleHapusBerita(berita.id)}
//                       className="text-red-600 hover:text-red-900 inline-flex items-center space-x-1"
//                     >
//                       <Trash2 className="w-4 h-4" />
//                       <span>Hapus</span>
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Empty State */}
//         {beritas.length === 0 && (
//           <div className="text-center py-12">
//             <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
//             <p className="text-gray-500 text-lg">Belum ada berita</p>
//             <p className="text-gray-400 text-sm">Klik tombol "Tambah Berita" untuk membuat berita baru</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default BeritaAdmin;

// src/components/admin/pages/BeritaAdmin.tsx
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Plus, Edit, Trash2, Image as ImageIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Berita {
  id: number;
  judul: string;
  isiBerita: string;
  gambar: string | null;
  dokumenPdf: string | null;
  tanggal: string;
  author?: {
    name: string;
  };
}

const BeritaAdmin = () => {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [beritas, setBeritas] = useState<Berita[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBeritas = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/berita');
      const result = await response.json();

      if (result.success) {
        setBeritas(result.data);
      }
    } catch (error) {
      console.error('Error fetching beritas:', error);
      alert('Gagal mengambil data berita');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBeritas();
  }, []);

  const handleTambahBerita = () => {
    router.push('/admin/berita/tambah');
  };

  const handleEditBerita = (id: number) => {
    router.push(`/admin/berita/edit/${id}`);
  };

  const handleHapusBerita = async (id: number) => {
    if (!confirm('Yakin ingin menghapus berita ini?')) return;

    try {
      const response = await fetch(`/api/berita?id=${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        alert('Berita berhasil dihapus!');
        fetchBeritas();
      } else {
        alert('Gagal menghapus berita');
      }
    } catch (error) {
      console.error('Error deleting berita:', error);
      alert('Terjadi kesalahan saat menghapus berita');
    }
  };

  const stripHtml = (html: string) => {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data berita...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Manajemen Berita</h1>
          <p className="text-gray-600 mt-1">Kelola berita dan pengumuman sekolah</p>
        </div>
        <button
          onClick={handleTambahBerita}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Tambah Berita</span>
        </button>
      </div>

      {/* Tabel Berita */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gambar
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Judul
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tanggal
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {beritas.map((berita) => (
                <tr key={berita.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {berita.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {berita.gambar ? (
                      <img
                        src={berita.gambar}
                        alt={berita.judul}
                        className="w-16 h-16 object-cover rounded"
                        onError={(e) => {
                          // Fallback jika gambar gagal dimuat
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = `
                            <div class="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                              <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          `;
                        }}
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                        <ImageIcon className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{berita.judul}</div>
                    <div className="text-sm text-gray-500">
                      {stripHtml(berita.isiBerita).substring(0, 60)}...
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(berita.tanggal).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEditBerita(berita.id)}
                      className="text-blue-600 hover:text-blue-900 inline-flex items-center space-x-1"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleHapusBerita(berita.id)}
                      className="text-red-600 hover:text-red-900 inline-flex items-center space-x-1"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Hapus</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {beritas.length === 0 && (
          <div className="text-center py-12">
            <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Belum ada berita</p>
            <p className="text-gray-400 text-sm">Klik tombol "Tambah Berita" untuk membuat berita baru</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BeritaAdmin;