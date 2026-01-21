//src/components/guest/pages/AlbumKenangan.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Loader2, Calendar } from 'lucide-react';

interface AlbumItem {
    id: number;
    judul: string;
    deskripsi: string | null;
    imageUrl: string;
    tahunAngkatan: string;
    createdAt: string;
}

const AlbumKenangan = () => {
    const [albums, setAlbums] = useState<AlbumItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAlbums = async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await fetch('/api/album-kenangan');

                if (!res.ok) {
                    throw new Error('Gagal mengambil data album kenangan');
                }

                const data = await res.json();
                setAlbums(data);
            } catch (err: any) {
                console.error('Fetch error:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAlbums();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center py-20">
                        <Loader2 className="w-12 h-12 animate-spin mx-auto text-green-600" />
                        <p className="mt-4 text-gray-600">Memuat album kenangan...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4z" />
                            <path fillRule="evenodd" d="M3 8h14v7a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm5 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
                        </svg>
                        Kenangan Siswa
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Album <span className="text-green-600">Kenangan</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Koleksi foto kenangan siswa-siswi MTsS Puncak Alai dari berbagai angkatan
                    </p>
                </div>

                {error && (
                    <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6 max-w-2xl mx-auto">
                        {error}
                    </div>
                )}

                {/* Grid Album */}
                {albums.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-8">
                        {albums.map((album) => (
                            <div
                                key={album.id}
                                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                            >
                                {/* Image */}
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={album.imageUrl}
                                        alt={album.judul}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Tahun Badge */}
                                    <div className="absolute top-4 right-4">
                                        <span className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                                            Angkatan {album.tahunAngkatan}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        {album.judul}
                                    </h3>

                                    {album.deskripsi && (
                                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                            {album.deskripsi}
                                        </p>
                                    )}

                                    <div className="flex items-center text-sm text-gray-500 mt-4 pt-4 border-t border-gray-100">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        {new Date(album.createdAt).toLocaleDateString('id-ID', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric',
                                        })}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">Belum Ada Album</h3>
                        <p className="text-gray-500">Album kenangan akan ditampilkan di sini</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AlbumKenangan;
