// src/components/admin/pages/TentangSekolahAdmin.tsx
'use client';
import { useState, useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { Save, Loader2, AlertTriangle, School, ImageIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface TentangData {
  sejarah: string;
  fotoSekolah: string;
}

const TentangSekolahAdmin = () => {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [formData, setFormData] = useState<TentangData>({
    sejarah: '',
    fotoSekolah: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'loading') return;
    if (session?.user?.role === 'ADMIN') {
      fetchTentangSekolah();
    }
  }, [session, status]);

  const fetchTentangSekolah = async () => {
    try {
      setFetchingData(true);
      const response = await fetch('/api/tentang-sekolah', {
        cache: 'no-store',
      });
      const result = await response.json();
      if (result.success && result.data) {
        setFormData({
          sejarah: result.data.sejarah || '',
          fotoSekolah: result.data.fotoSekolah || '',
        });
        setPreview(result.data.fotoSekolah || '');
        if (editorRef.current) {
          editorRef.current.innerHTML = result.data.sejarah || '';
        }
      }
    } catch (error) {
      console.error('Error fetching tentang sekolah:', error);
      alert('Gagal mengambil data');
    } finally {
      setFetchingData(false);
    }
  };

  const applyFormat = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const handleInput = () => {
    if (editorRef.current) {
      setFormData((prev) => ({ ...prev, sejarah: editorRef.current!.innerHTML }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async () => {
    if (!session?.user || session.user.role !== 'ADMIN') {
      alert('Akses Ditolak. Anda bukan Admin.');
      return;
    }
    if (!formData.sejarah.trim()) {
      alert('Cerita sekolah harus diisi!');
      return;
    }
    setLoading(true);
    try {
      const form = new FormData();
      form.append('sejarah', formData.sejarah);
      if (selectedFile) {
        form.append('foto', selectedFile);
      }
      const response = await fetch('/api/tentang-sekolah', {
        method: 'PUT',
        body: form,
      });
      const result = await response.json();
      if (response.ok && result.success) {
        alert('Data tentang sekolah berhasil diperbarui!');
        setSelectedFile(null);
      } else {
        alert('Gagal memperbarui: ' + (result.message || 'Terjadi kesalahan server.'));
      }
    } catch (error) {
      console.error('Error saving data:', error);
      alert('Terjadi kesalahan saat menyimpan');
    } finally {
      setLoading(false);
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
        <p className="text-gray-600 mt-2">Halaman ini hanya dapat diakses oleh Admin.</p>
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
        <p className="text-gray-600 ml-4">Memuat data...</p>
      </div>
    );
  }
  return (
    <div className="w-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-2">
          <School className="w-8 h-8 text-green-600" />
          <span>Kelola Tentang Sekolah</span>
        </h1>
        <p className="text-gray-600 mt-1">Atur foto dan cerita sekolah</p>
      </div>
      <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
        {/* Foto */}
        <div>
          <label className="block text-gray-700 font-medium mb-2 flex items-center space-x-2">
            <ImageIcon className="w-5 h-5 text-green-600" />
            <span>Foto Sekolah</span>
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
          />
          {preview && (
            <img
              src={preview}
              alt="Preview Foto Sekolah"
              className="mt-4 w-48 h-48 object-cover rounded-lg"
            />
          )}
        </div>
        {/* Cerita */}
        <div>
          <label className="block text-gray-700 font-medium mb-2 flex items-center space-x-2">
            <School className="w-5 h-5 text-green-600" />
            <span>
              Cerita Sekolah <span className="text-red-500">*</span>
            </span>
          </label>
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
          </div>
          <div
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            className="w-full min-h-[300px] px-4 py-3 border-2 border-t-0 border-gray-300 rounded-b-lg focus:outline-none focus:border-green-500 text-left"
            suppressContentEditableWarning={true}
            style={{ direction: 'ltr', unicodeBidi: 'plaintext' }}
          />
          <div className="text-right text-sm text-gray-500 mt-1">
            <span
              className={
                (formData.sejarah.replace(/<[^>]*>?/gm, '').length > 2000
                  ? 'text-red-500'
                  : '')
              }
            >
              {formData.sejarah.replace(/<[^>]*>?/gm, '').length}
            </span> / 2000
          </div>
        </div>
        <div className="flex justify-end space-x-3 pt-6 border-t">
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
                <span>Simpan Perubahan</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TentangSekolahAdmin;