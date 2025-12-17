//src/components/admin/pages/TambahGaleriAdmin.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, UploadCloud, Loader2 } from 'lucide-react';

const TambahGaleriAdmin = () => {
  const router = useRouter();
  const [judul, setJudul] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 2 * 1024 * 1024) { // 2MB limit
        setError('Ukuran file tidak boleh melebihi 2MB.');
        return;
      }
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(selectedFile.type)) {
        setError('Hanya file gambar (JPEG, PNG, WebP) yang diizinkan.');
        return;
      }
      
      setError(null);
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!judul || !file) {
      setError('Judul dan gambar wajib diisi.');
      return;
    }

    // 1. Upload the image first
    setIsUploading(true);
    setError(null);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', 'galeri'); // Specify the folder

    let imageUrl = '';
    try {
      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const uploadData = await uploadRes.json();
      if (!uploadRes.ok || !uploadData.success) {
        throw new Error(uploadData.message || 'Gagal mengunggah gambar.');
      }
      imageUrl = uploadData.url;
    } catch (err: any) {
      setError(err.message);
      setIsUploading(false);
      return;
    }
    setIsUploading(false);

    // 2. Submit the gallery data with the new image URL
    setIsSubmitting(true);
    try {
      const galleryRes = await fetch('/api/galeri', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ judul, imageUrl }),
      });

      const galleryData = await galleryRes.json();
      if (!galleryRes.ok) {
        throw new Error(galleryData.message || 'Gagal menyimpan data galeri.');
      }

      alert('Data galeri berhasil ditambahkan!');
      router.refresh();
      router.push('/admin/galeri');
    } catch (err: any) {
      setError(err.message);
      // TODO: Consider deleting the uploaded image if this step fails
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const isLoading = isUploading || isSubmitting;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/admin/galeri" className="inline-flex items-center text-blue-600 hover:underline mb-6">
        <ArrowLeft className="w-5 h-5 mr-2" />
        Kembali ke Daftar Galeri
      </Link>
      <h1 className="text-3xl font-bold mb-6">Tambah Item Galeri Baru</h1>

      <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
        <form onSubmit={handleSubmit}>
          {error && <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4">{error}</div>}
          
          <div className="mb-6">
            <label htmlFor="judul" className="block text-lg font-medium text-gray-700 mb-2">
              Judul Kegiatan
            </label>
            <input
              type="text"
              id="judul"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              placeholder="Contoh: Lomba 17 Agustus"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-lg font-medium text-gray-700 mb-2">
              Gambar
            </label>
            <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                {preview ? (
                  <img src={preview} alt="Preview" className="mx-auto h-48 w-auto rounded-md object-cover" />
                ) : (
                  <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                )}
                <div className="flex text-sm text-gray-600">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none"
                  >
                    <span>Unggah file</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
                  </label>
                  <p className="pl-1">atau tarik dan lepas</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, WEBP hingga 2MB</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 disabled:bg-gray-400 flex items-center"
            >
              {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
              {isUploading ? 'Mengunggah...' : isSubmitting ? 'Menyimpan...' : 'Simpan Galeri'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TambahGaleriAdmin;
