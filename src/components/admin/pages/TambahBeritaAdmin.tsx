// 'use client';

// import { useState, ChangeEvent, useRef, useEffect } from 'react';
// import { useSession } from 'next-auth/react';
// import { Newspaper, ArrowLeft, Image as ImageIcon, FileText, Save, Loader2, AlertTriangle } from 'lucide-react';
// import { useRouter } from 'next/navigation';

// interface FormData {
//   judul: string;
//   isiBerita: string;
//   gambar: string; 
//   dokumenPdf: string;
// }

// interface TambahBeritaAdminProps {
//   editMode?: boolean;
//   beritaId?: number;
// }

// const TambahBeritaAdmin = ({ 
//   editMode = false, 
//   beritaId
// }: TambahBeritaAdminProps) => {
//   const router = useRouter();
//   const { data: session, status } = useSession();
  
//   const [formData, setFormData] = useState<FormData>({
//     judul: '',
//     isiBerita: '',
//     gambar: '',
//     dokumenPdf: ''
//   });

//   const [previewGambar, setPreviewGambar] = useState<string>('');
//   const [previewPdf, setPreviewPdf] = useState<string>('');
//   const [loading, setLoading] = useState(false);
//   const [fetchingData, setFetchingData] = useState(false);
  
//   const gambarInputRef = useRef<HTMLInputElement>(null);
//   const pdfInputRef = useRef<HTMLInputElement>(null);
//   const editorRef = useRef<HTMLDivElement>(null);

//   // Load data untuk edit mode
//   useEffect(() => {
//     if (status === 'loading') return; // Tunggu auth selesai

//     // Hanya fetch jika user adalah admin
//     if (session && session.user) {
//       if (editMode && beritaId) {
//         fetchBeritaDetail();
//       }
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [editMode, beritaId, session, status]);

//   const fetchBeritaDetail = async () => {
//     if (!session) return; // Pastikan session ada

//     try {
//       setFetchingData(true);
      
//       const response = await fetch(`/api/berita/${beritaId}`); 
      
//       const result = await response.json();
      
//       if (result.success && result.data) {
//         const berita = result.data;
//         setFormData({
//           judul: berita.judul || '',
//           isiBerita: berita.isiBerita || '',
//           gambar: berita.gambar || '',
//           dokumenPdf: berita.dokumenPdf || ''
//         });
//         setPreviewGambar(berita.gambar || '');
//         setPreviewPdf(berita.dokumenPdf || '');
//         if (editorRef.current) {
//           editorRef.current.innerHTML = berita.isiBerita || '';
//         }
//       } else {
//         alert('Gagal mengambil data berita: ' + result.message);
//         router.push('/admin/berita');
//       }
//     } catch (error) {
//       console.error('Error fetching berita:', error);
//       alert('Gagal mengambil data berita');
//       router.push('/admin/berita');
//     } finally {
//       setFetchingData(false);
//     }
//   };
  
//   const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };
  
//   const handleGambarChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       if (file.size > 2 * 1024 * 1024) { alert('Ukuran gambar maksimal 2MB!'); return; }
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPreviewGambar(reader.result as string);
//         setFormData(prev => ({ ...prev, gambar: reader.result as string }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };
  
//   const handlePdfChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       if (file.size > 5 * 1024 * 1024) { alert('Ukuran PDF maksimal 5MB!'); return; }
//       if (file.type !== 'application/pdf') { alert('File harus berformat PDF!'); return; }
//       setPreviewPdf(file.name); 
//       setFormData(prev => ({ ...prev, dokumenPdf: file.name })); 
//     }
//   };
  
//   const applyFormat = (command: string, value?: string) => {
//     document.execCommand(command, false, value);
//     editorRef.current?.focus();
//     handleEditorChange();
//   };
  
//   const handleEditorChange = () => {
//     if (editorRef.current) {
//       setFormData(prev => ({ ...prev, isiBerita: editorRef.current!.innerHTML }));
//     }
//   };

//   const handleSubmit = async () => {
//     // Cek session dari NextAuth
//     if (!session || !session.user) {
//       alert('Anda harus login untuk menambah berita');
//       return;
//     }

//     if (!formData.judul.trim() || !formData.isiBerita.trim()) {
//       alert('Judul dan isi berita harus diisi!');
//       return;
//     }

//     setLoading(true);

//     try {
//       // Kita tidak perlu mengirim authorId, backend akan menentukannya dari session
//       const dataToSend = {
//         judul: formData.judul,
//         isiBerita: formData.isiBerita,
//         gambar: formData.gambar,
//         dokumenPdf: formData.dokumenPdf,
//       };

//       const url = editMode ? `/api/berita/${beritaId}` : '/api/berita';
//       const method = editMode ? 'PUT' : 'POST';

//       const response = await fetch(url, {
//         method,
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(dataToSend), // Kirim data tanpa authorId
//       });

//       const result = await response.json();

//       if (response.ok && result.success) {
//         alert(editMode ? 'Berita berhasil diupdate!' : 'Berita berhasil ditambahkan!');
//         router.push('/admin/berita');
//       } else {
//         alert('Gagal menyimpan berita: ' + (result.message || 'Terjadi kesalahan server.'));
//       }
//     } catch (error) {
//       console.error('Error saving berita:', error);
//       alert('Terjadi kesalahan saat menyimpan berita');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBatal = () => {
//     if (confirm('Yakin ingin membatalkan? Data yang diisi akan hilang.')) {
//       router.push('/admin/berita');
//     }
//   };

//   // =======================================================
//   // PENGECEKAN OTORISASI DI LEVEL HALAMAN
//   // =======================================================
//   if (status === 'loading') {
//     return (
//       <div className="w-full flex items-center justify-center min-h-screen">
//         <Loader2 className="w-16 h-16 animate-spin text-green-600" />
//         <p className="text-gray-600 ml-4">Memeriksa status login...</p>
//       </div>
//     );
//   }

//   // Cek apakah user sudah login
//   if (!session) {
//     return (
//       <div className="w-full flex flex-col items-center justify-center min-h-screen text-center p-8">
//         <AlertTriangle className="w-16 h-16 text-red-500" />
//         <h1 className="text-3xl font-bold text-gray-800 mt-4">Akses Ditolak</h1>
//         <p className="text-gray-600 mt-2">
//           Anda harus login untuk mengakses halaman ini.
//         </p>
//         <button
//           onClick={() => router.push('/login')}
//           className="mt-6 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg"
//         >
//           Pergi ke Halaman Login
//         </button>
//       </div>
//     );
//   }
  
//   // Jika loading data edit
//   if (fetchingData) {
//     return (
//       <div className="w-full flex items-center justify-center min-h-screen">
//         <Loader2 className="w-16 h-16 animate-spin text-green-600" />
//         <p className="text-gray-600 ml-4">Memuat data berita...</p>
//       </div>
//     );
//   }

//   // Tampilkan halaman jika lolos semua pengecekan
//   return (
//     <div className="w-full">
//       {/* Page Header */}
//       <div className="flex items-center mb-6">
//         <button
//           onClick={() => router.push('/admin/berita')}
//           className="mr-4 text-gray-600 hover:text-gray-800"
//         >
//           <ArrowLeft className="w-6 h-6" />
//         </button>
//         <div>
//           <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-2">
//             <Newspaper className="w-8 h-8 text-green-600" />
//             <span>{editMode ? 'Edit Berita' : 'Tambah Berita Baru'}</span>
//           </h1>
//           <p className="text-gray-600 mt-1">
//             {editMode ? 'Perbarui informasi berita' : 'Buat berita dan pengumuman baru'}
//           </p>
//         </div>
//       </div>

//       {/* Form Card */}
//       <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
//         {/* Judul */}
//         <div>
//           <label className="block text-gray-700 font-medium mb-2">
//             Judul Berita <span className="text-red-500">*</span>
//           </label>
//           <input
//             type="text"
//             name="judul"
//             value={formData.judul}
//             onChange={handleInputChange}
//             className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
//             placeholder="Masukkan judul berita"
//           />
//         </div>

//         {/* Isi Berita dengan Rich Text Editor */}
//         <div>
//           <label className="block text-gray-700 font-medium mb-2">
//             Isi Berita <span className="text-red-500">*</span>
//           </label>
          
//           {/* Toolbar */}
//           <div className="border-2 border-gray-300 rounded-t-lg p-2 bg-gray-50 flex flex-wrap gap-2">
//              <button
//               type="button"
//               onClick={() => applyFormat('bold')}
//               className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 font-bold"
//               title="Bold"
//             >B</button>
//             <button
//               type="button"
//               onClick={() => applyFormat('italic')}
//               className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 italic"
//               title="Italic"
//             >I</button>
//             <button
//               type="button"
//               onClick={() => applyFormat('underline')}
//               className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 underline"
//               title="Underline"
//             >U</button>
//             <div className="w-px bg-gray-300"></div>
//             <button
//               type="button"
//               onClick={() => applyFormat('justifyLeft')}
//               className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
//               title="Align Left"
//             >≡</button>
//             <button
//               type="button"
//               onClick={() => applyFormat('justifyCenter')}
//               className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
//               title="Align Center"
//             >≣</button>
//             <button
//               type="button"
//               onClick={() => applyFormat('justifyRight')}
//               className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
//               title="Align Right"
//             >≡</button>
//             <div className="w-px bg-gray-300"></div>
//             <button
//               type="button"
//               onClick={() => applyFormat('insertUnorderedList')}
//               className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
//               title="Bullet List"
//             >• List</button>
//             <button
//               type="button"
//               onClick={() => applyFormat('insertOrderedList')}
//               className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
//               title="Numbered List"
//             >1. List</button>
//           </div>

//           {/* Editor Area */}
//           <div
//             ref={editorRef}
//             contentEditable
//             onInput={handleEditorChange}
//             className="w-full min-h-[400px] px-4 py-3 border-2 border-t-0 border-gray-300 rounded-b-lg focus:outline-none focus:border-green-500"
//             suppressContentEditableWarning={true}
//             dangerouslySetInnerHTML={{ __html: formData.isiBerita }} 
//           />
//         </div>

//         {/* Upload Gambar */}
//         <div>
//           <label className="block text-gray-700 font-medium mb-2">Gambar Berita</label>
//           <div className="flex items-center space-x-4">
//             <button
//               type="button"
//               onClick={() => gambarInputRef.current?.click()}
//               className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg flex items-center space-x-2"
//             >
//               <ImageIcon className="w-5 h-5" />
//               <span>Pilih Gambar</span>
//             </button>
//             <input
//               ref={gambarInputRef}
//               type="file"
//               accept="image/*"
//               onChange={handleGambarChange}
//               className="hidden"
//             />
//             {previewGambar && (
//               <div className="relative">
//                 <img 
//                   src={previewGambar} 
//                   alt="Preview" 
//                   className="w-32 h-32 object-cover rounded border-2 border-gray-300"
//                 />
//               </div>
//             )}
//           </div>
//           <p className="text-sm text-gray-500 mt-1">Format: JPG, PNG (Max: 2MB)</p>
//         </div>

//         {/* Upload Dokumen PDF */}
//         <div>
//           <label className="block text-gray-700 font-medium mb-2">Dokumen Pendukung (PDF)</label>
//           <div className="flex items-center space-x-4">
//             <button
//               type="button"
//               onClick={() => pdfInputRef.current?.click()}
//               className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg flex items-center space-x-2"
//             >
//               <FileText className="w-5 h-5" />
//               <span>Pilih PDF</span>
//             </button>
//             <input
//               ref={pdfInputRef}
//               type="file"
//               accept=".pdf"
//               onChange={handlePdfChange}
//               className="hidden"
//             />
//             {previewPdf && (
//               <span className="text-sm text-gray-700 flex items-center space-x-2 bg-red-50 px-3 py-2 rounded">
//                 <FileText className="w-4 h-4 text-red-600" />
//                 <span>{previewPdf.startsWith('data:') ? 'File PDF' : previewPdf}</span>
//               </span>
//             )}
//           </div>
//           <p className="text-sm text-gray-500 mt-1">Format: PDF (Max: 5MB) - Opsional</p>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex justify-end space-x-3 pt-6 border-t">
//           <button
//             onClick={handleBatal}
//             disabled={loading}
//             className="px-6 py-3 border-2 border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-100 transition-all disabled:opacity-50"
//           >
//             Batal
//           </button>
//           <button
//             onClick={handleSubmit}
//             disabled={loading}
//             className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg flex items-center space-x-2 transition-all disabled:opacity-50"
//           >
//             {loading ? (
//               <>
//                 <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
//                 <span>Menyimpan...</span>
//               </>
//             ) : (
//               <>
//                 <Save className="w-5 h-5" />
//                 <span>{editMode ? 'Update Berita' : 'Simpan Berita'}</span>
//               </>
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TambahBeritaAdmin;

// src/components/admin/pages/TambahBeritaAdmin.tsx
'use client';

import { useState, ChangeEvent, useRef, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Newspaper, ArrowLeft, Image as ImageIcon, FileText, Save, Loader2, AlertTriangle } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface FormData {
  judul: string;
  isiBerita: string;
  gambar: string;
  dokumenPdf: string;
}

interface TambahBeritaAdminProps {
  editMode?: boolean;
  beritaId?: number;
}

const TambahBeritaAdmin = ({
  editMode = false,
  beritaId
}: TambahBeritaAdminProps) => {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [formData, setFormData] = useState<FormData>({
    judul: '',
    isiBerita: '',
    gambar: '',
    dokumenPdf: ''
  });

  const [previewGambar, setPreviewGambar] = useState<string>('');
  const [previewPdf, setPreviewPdf] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(false);

  const gambarInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  // Load data untuk edit mode
  useEffect(() => {
    if (status === 'loading') return;

    if (session?.user?.role === 'ADMIN') {
      if (editMode && beritaId) {
        fetchBeritaDetail();
      }
    }
  }, [editMode, beritaId, session, status]);

  const fetchBeritaDetail = async () => {
    try {
      setFetchingData(true);
      const response = await fetch(`/api/berita/${beritaId}`, {
        cache: 'no-store'
      });

      const result = await response.json();

      if (result.success && result.data) {
        const berita = result.data;
        setFormData({
          judul: berita.judul || '',
          isiBerita: berita.isiBerita || '',
          gambar: berita.gambar || '',
          dokumenPdf: berita.dokumenPdf || ''
        });
        setPreviewGambar(berita.gambar || '');
        setPreviewPdf(berita.dokumenPdf || '');
        
        // Set content editor setelah data dimuat
        if (editorRef.current) {
          editorRef.current.innerHTML = berita.isiBerita || '';
        }
      } else {
        alert('Gagal mengambil data berita: ' + result.message);
        router.push('/admin/berita');
      }
    } catch (error) {
      console.error('Error fetching berita:', error);
      alert('Gagal mengambil data berita');
      router.push('/admin/berita');
    } finally {
      setFetchingData(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGambarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran gambar maksimal 2MB!');
      return;
    }

    // Upload gambar ke endpoint /api/upload dengan folder 'berita/gambar'
    const upload = async () => {
      try {
        const fd = new FormData();
        fd.append('file', file);
        fd.append('folder', 'berita/gambar');

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: fd,
        });

        const json = await res.json();
        if (json.success && json.url) {
          setPreviewGambar(json.url);
          setFormData(prev => ({ ...prev, gambar: json.url }));
        } else {
          alert('Gagal mengunggah gambar: ' + (json.message || ''));
        }
      } catch (err) {
        console.error('Upload gambar error:', err);
        alert('Terjadi kesalahan saat mengunggah gambar');
      }
    };

    upload();
  };

  const handlePdfChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validasi ukuran file
    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran PDF maksimal 5MB!');
      return;
    }
    
    // Validasi tipe file
    if (file.type !== 'application/pdf') {
      alert('File harus berformat PDF!');
      return;
    }

    // Upload dokumen ke endpoint /api/upload dengan folder 'berita/dokumen'
    const uploadPdf = async () => {
      try {
        const fd = new FormData();
        fd.append('file', file);
        fd.append('folder', 'berita/dokumen');

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: fd,
        });

        if (!res.ok) {
          const json = await res.json();
          throw new Error(json.message || `HTTP ${res.status}`);
        }

        const json = await res.json();
        if (json.success && json.url) {
          setPreviewPdf(file.name);
          setFormData(prev => ({ ...prev, dokumenPdf: json.url }));
        } else {
          alert('Gagal mengunggah dokumen: ' + (json.message || 'Unknown error'));
        }
      } catch (err) {
        console.error('Upload pdf error:', err);
        alert('Terjadi kesalahan saat mengunggah dokumen: ' + (err instanceof Error ? err.message : String(err)));
      }
    };

    uploadPdf();
  };

  const applyFormat = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  // PERBAIKAN: Gunakan onInput untuk menangkap perubahan
  const handleEditorInput = () => {
    if (editorRef.current) {
      setFormData(prev => ({ ...prev, isiBerita: editorRef.current!.innerHTML }));
    }
  };

  const handleSubmit = async () => {
    if (!session?.user || session.user.role !== 'ADMIN') {
      alert('Akses Ditolak. Anda bukan Admin.');
      return;
    }

    if (!formData.judul.trim() || !formData.isiBerita.trim()) {
      alert('Judul dan isi berita harus diisi!');
      return;
    }

    setLoading(true);

    try {
      const dataToSend = {
        judul: formData.judul,
        isiBerita: formData.isiBerita,
        gambar: formData.gambar,
        dokumenPdf: formData.dokumenPdf,
      };

      const url = editMode ? `/api/berita/${beritaId}` : '/api/berita';
      const method = editMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        alert(editMode ? 'Berita berhasil diupdate!' : 'Berita berhasil ditambahkan!');
        router.push('/admin/berita');
      } else {
        alert('Gagal menyimpan berita: ' + (result.message || 'Terjadi kesalahan server.'));
      }
    } catch (error) {
      console.error('Error saving berita:', error);
      alert('Terjadi kesalahan saat menyimpan berita');
    } finally {
      setLoading(false);
    }
  };

  const handleBatal = () => {
    if (confirm('Yakin ingin membatalkan? Data yang diisi akan hilang.')) {
      router.push('/admin/berita');
    }
  };

  if (status === 'loading') {
    return (
      <div className="w-full flex items-center justify-center min-h-screen">
        <Loader2 className="w-16 h-16 animate-spin text-green-600" />
        <p className="text-gray-600 ml-4">Memeriksa status login...</p>
      </div>
    );
  }

  if (!session?.user || session.user.role !== 'ADMIN') {
    return (
      <div className="w-full flex flex-col items-center justify-center min-h-screen text-center p-8">
        <AlertTriangle className="w-16 h-16 text-red-500" />
        <h1 className="text-3xl font-bold text-gray-800 mt-4">Akses Ditolak</h1>
        <p className="text-gray-600 mt-2">
          Halaman ini hanya dapat diakses oleh Admin.
        </p>
        <button
          onClick={() => router.push('/login')}
          className="mt-6 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg"
        >
          Pergi ke Halaman Login
        </button>
      </div>
    );
  }

  if (fetchingData) {
    return (
      <div className="w-full flex items-center justify-center min-h-screen">
        <Loader2 className="w-16 h-16 animate-spin text-green-600" />
        <p className="text-gray-600 ml-4">Memuat data berita...</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={() => router.push('/admin/berita')}
          className="mr-4 text-gray-600 hover:text-gray-800"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-2">
            <Newspaper className="w-8 h-8 text-green-600" />
            <span>{editMode ? 'Edit Berita' : 'Tambah Berita Baru'}</span>
          </h1>
          <p className="text-gray-600 mt-1">
            {editMode ? 'Perbarui informasi berita' : 'Buat berita dan pengumuman baru'}
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
        {/* Judul */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Judul Berita <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="judul"
            value={formData.judul}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
            placeholder="Masukkan judul berita"
          />
        </div>

        {/* Isi Berita dengan Rich Text Editor */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Isi Berita <span className="text-red-500">*</span>
          </label>

          {/* Toolbar */}
          <div className="border-2 border-gray-300 rounded-t-lg p-2 bg-gray-50 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyFormat('bold')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 font-bold"
              title="Bold"
            >
              B
            </button>
            <button
              type="button"
              onClick={() => applyFormat('italic')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 italic"
              title="Italic"
            >
              I
            </button>
            <button
              type="button"
              onClick={() => applyFormat('underline')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 underline"
              title="Underline"
            >
              U
            </button>
            <div className="w-px bg-gray-300"></div>
            <button
              type="button"
              onClick={() => applyFormat('justifyLeft')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
              title="Align Left"
            >
              ≡
            </button>
            <button
              type="button"
              onClick={() => applyFormat('justifyCenter')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
              title="Align Center"
            >
              ≣
            </button>
            <button
              type="button"
              onClick={() => applyFormat('justifyRight')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
              title="Align Right"
            >
              ≡
            </button>
            <div className="w-px bg-gray-300"></div>
            <button
              type="button"
              onClick={() => applyFormat('insertUnorderedList')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
              title="Bullet List"
            >
              • List
            </button>
            <button
              type="button"
              onClick={() => applyFormat('insertOrderedList')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
              title="Numbered List"
            >
              1. List
            </button>
          </div>

          {/* Editor Area - PERBAIKAN: Hapus dangerouslySetInnerHTML dari sini */}
          <div
            ref={editorRef}
            contentEditable
            onInput={handleEditorInput}
            className="w-full min-h-[400px] px-4 py-3 border-2 border-t-0 border-gray-300 rounded-b-lg focus:outline-none focus:border-green-500 text-left"
            suppressContentEditableWarning={true}
            style={{ direction: 'ltr', unicodeBidi: 'plaintext' }}
          />
        </div>

        {/* Upload Gambar */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Gambar Berita</label>
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => gambarInputRef.current?.click()}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <ImageIcon className="w-5 h-5" />
              <span>Pilih Gambar</span>
            </button>
            <input
              ref={gambarInputRef}
              type="file"
              accept="image/*"
              onChange={handleGambarChange}
              className="hidden"
            />
            {previewGambar && (
              <div className="relative">
                <img
                  src={previewGambar}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded border-2 border-gray-300"
                />
              </div>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-1">Format: JPG, PNG (Max: 2MB)</p>
        </div>

        {/* Upload Dokumen PDF */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Dokumen Pendukung (PDF)</label>
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => pdfInputRef.current?.click()}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <FileText className="w-5 h-5" />
              <span>Pilih PDF</span>
            </button>
            <input
              ref={pdfInputRef}
              type="file"
              accept=".pdf"
              onChange={handlePdfChange}
              className="hidden"
            />
            {previewPdf && (
              <span className="text-sm text-gray-700 flex items-center space-x-2 bg-red-50 px-3 py-2 rounded">
                <FileText className="w-4 h-4 text-red-600" />
                <span>{previewPdf}</span>
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-1">Format: PDF (Max: 5MB) - Opsional</p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-6 border-t">
          <button
            onClick={handleBatal}
            disabled={loading}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-100 transition-all disabled:opacity-50"
          >
            Batal
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg flex items-center space-x-2 transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Menyimpan...</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>{editMode ? 'Update Berita' : 'Simpan Berita'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TambahBeritaAdmin;