//src/components/admin/pages/EditAlbumKenangan.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Loader2, Upload } from 'lucide-react';

interface AlbumItem {
    judul: string;
    deskripsi: string | null;
    imageUrl: string;
    tahunAngkatan: string;
}

const EditAlbumKenangan = () => {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;

    const [formData, setFormData] = useState<AlbumItem>({
        judul: '',
        deskripsi: '',
        imageUrl: '',
        tahunAngkatan: '',
    });
    const [newImageFile, setNewImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [uploadingImage, setUploadingImage] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setError('ID tidak ditemukan');
            setIsFetching(false);
            return;
        }

        const fetchAlbum = async () => {
            try {
                setIsFetching(true);
                setError(null);
                const res = await fetch(`/api/album-kenangan/${id}`);

                if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.message || 'Gagal memuat data album');
                }

                const data: AlbumItem = await res.json();
                setFormData(data);
            } catch (err: any) {
                console.error('Fetch error:', err);
                setError(err.message);
            } finally {
                setIsFetching(false);
            }
        };

        fetchAlbum();
    }, [id]);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            setError('Ukuran file terlalu besar. Maksimal 5MB');
            return;
        }

        if (!file.type.startsWith('image/')) {
            setError('File harus berupa gambar');
            return;
        }

        try {
            setUploadingImage(true);
            setError(null);

            const uploadFormData = new FormData();
            uploadFormData.append('file', file);

            const res = await fetch('/api/upload', {
                method: 'POST',
                body: uploadFormData,
            });

            if (!res.ok) {
                throw new Error('Gagal upload gambar');
            }

            const data = await res.json();
            setFormData(prev => ({ ...prev, imageUrl: data.url }));
            setImagePreview(data.url);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setUploadingImage(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formData.judul.trim() || !formData.tahunAngkatan) {
            setError('Judul dan Tahun Angkatan wajib diisi');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const res = await fetch(`/api/album-kenangan/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Gagal memperbarui album');
            }

            alert('Album berhasil diperbarui!');
            router.push('/admin/album-kenangan');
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

    if (error && !isFetching && !formData.judul) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center">
                    <div className="bg-red-100 text-red-700 p-4 rounded-md inline-block">
                        {error}
                    </div>
                    <div className="mt-4">
                        <Link href="/admin/album-kenangan" className="text-blue-600 hover:underline">
                            Kembali ke Daftar Album
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6">
                <Link
                    href="/admin/album-kenangan"
                    className="inline-flex items-center text-blue-600 hover:text-blue-800"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Kembali
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
                <h1 className="text-2xl font-bold mb-6">Edit Album Kenangan</h1>

                {error && (
                    <div className="bg-red-100 text-red-700 p-4 rounded-md mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Jud ul Album <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Contoh: Angkatan Pertama 2020"
                            value={formData.judul}
                            onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tahun Angkatan <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Contoh: 2020"
                            value={formData.tahunAngkatan}
                            onChange={(e) => setFormData({ ...formData, tahunAngkatan: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Deskripsi
                        </label>
                        <textarea
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows={4}
                            placeholder="Deskripsi singkat tentang album ini..."
                            value={formData.deskripsi || ''}
                            onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Gambar Utama
                        </label>

                        {/* Current Image */}
                        <div className="mb-4">
                            <p className="text-sm text-gray-600 mb-2">Gambar saat ini:</p>
                            <div className="relative w-64 h-48 rounded-lg overflow-hidden border border-gray-300">
                                <Image
                                    src={imagePreview || formData.imageUrl}
                                    alt="Current"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                        </div>

                        {/* Upload New Image */}
                        <div className="mt-4">
                            <p className="text-sm text-gray-600 mb-2">Upload gambar baru (opsional):</p>
                            <div className="flex items-center gap-4">
                                <label className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
                                    <Upload className="w-4 h-4 mr-2" />
                                    Pilih Gambar Baru
                                    <input
                                        type="file"
                                        className="sr-only"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        disabled={uploadingImage}
                                    />
                                </label>
                                {uploadingImage && (
                                    <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                                )}
                            </div>
                            <p className="text-xs text-gray-500 mt-2">PNG, JPG, JPEG hingga 5MB</p>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={isLoading || uploadingImage}
                            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                    Menyimpan...
                                </>
                            ) : (
                                'Simpan Perubahan'
                            )}
                        </button>
                        <Link
                            href="/admin/album-kenangan"
                            className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 text-center"
                        >
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditAlbumKenangan;
