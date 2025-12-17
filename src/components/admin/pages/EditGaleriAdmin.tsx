//src/components/admin/pages/EditGaleriAdmin.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Loader2 } from 'lucide-react';

interface GalleryItem {
  judul: string;
  imageUrl: string;
}

const EditGaleriAdmin = () => {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [judul, setJudul] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError('ID tidak ditemukan');
      setIsFetching(false);
      return;
    }

    const fetchItem = async () => {
      try {
        setIsFetching(true);
        setError(null);
        const res = await fetch(`/api/galeri/${id}`);
        
        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || 'Gagal memuat data item galeri');
        }
        
        const data: GalleryItem = await res.json();
        setJudul(data.judul);
        setImageUrl(data.imageUrl);
      } catch (err: any) {
        console.error('Fetch error:', err);
        setError(err.message);
      } finally {
        setIsFetching(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!judul.trim()) {
      setError('Judul tidak boleh kosong.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/galeri/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ judul: judul.trim() }),
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || 'Gagal memperbarui data.');
      }

      alert('Data berhasil diperbarui!');
      router.push('/admin/galeri');
      router.refresh();
    } catch (err: any) {
      console.error('Update error:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };
  
  if (isFetching) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-600" />
          <p className="mt-4 text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  if (error && !isFetching && !judul) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="bg-red-100 text-red-700 p-4 rounded-md inline-block">
            {error}
          </div>
          <div className="mt-4">
            <Link href="/admin/galeri" className="text-blue-600 hover:underline">
              Kembali ke Daftar Galeri
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/admin/galeri" className="inline-flex items-center text-blue-600 hover:underline mb-6">
        <ArrowLeft className="w-5 h-5 mr-2" />
        Kembali ke Daftar Galeri
      </Link>
      <h1 className="text-3xl font-bold mb-6">Edit Item Galeri</h1>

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
              Gambar Saat Ini
            </label>
            {imageUrl ? (
              <div className="mt-2 relative w-full h-64 rounded-lg overflow-hidden border border-gray-300">
                <Image 
                  src={imageUrl} 
                  alt="Preview" 
                  fill
                  style={{ objectFit: 'contain' }}
                  sizes="(max-width: 768px) 100vw, 600px"
                />
              </div>
            ) : (
              <div className="mt-2 w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <p className="text-gray-400">Tidak ada gambar</p>
              </div>
            )}
            <p className="text-sm text-gray-500 mt-2">
              Untuk mengubah gambar, hapus item ini dan buat yang baru.
            </p>
          </div>

          <div className="flex justify-end space-x-4">
            <Link
              href="/admin/galeri"
              className="px-6 py-3 bg-gray-300 text-gray-700 font-semibold rounded-lg shadow-md hover:bg-gray-400 transition-colors"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center transition-colors"
            >
              {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
              {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditGaleriAdmin;