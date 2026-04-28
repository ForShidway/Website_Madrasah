// src/components/admin/pages/EkstrakurikulerAdmin.tsx
'use client';

import { useState, useEffect } from 'react';
import { Trash2, Edit, Plus, Activity } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface Ekstrakurikuler {
    id: number;
    nama: string;
    logo: string;
    createdAt: string;
    updatedAt: string;
}

export default function EkstrakurikulerAdmin() {
    const router = useRouter();
    const [ekstrakurikuler, setEkstrakurikuler] = useState<Ekstrakurikuler[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEkstrakurikuler();
    }, []);

    const fetchEkstrakurikuler = async () => {
        try {
            const res = await fetch('/api/ekstrakurikuler');
            const data = await res.json();

            if (data.success) {
                setEkstrakurikuler(data.data);
            } else {
                alert('Gagal mengambil data ekstrakurikuler');
            }
        } catch (error) {
            console.error('Error fetching ekstrakurikuler:', error);
            alert('Terjadi kesalahan saat mengambil data');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number, nama: string) => {
        if (!confirm(`Apakah Anda yakin ingin menghapus ekstrakurikuler "${nama}"?`)) {
            return;
        }

        try {
            const res = await fetch(`/api/ekstrakurikuler/${id}`, {
                method: 'DELETE',
            });

            const data = await res.json();

            if (data.success) {
                alert('Ekstrakurikuler berhasil dihapus');
                fetchEkstrakurikuler();
            } else {
                alert(data.message || 'Gagal menghapus ekstrakurikuler');
            }
        } catch (error) {
            console.error('Error deleting ekstrakurikuler:', error);
            alert('Terjadi kesalahan saat menghapus data');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                        <Activity className="text-emerald-600" size={32} />
                        Ekstrakurikuler
                    </h1>
                    <p className="text-gray-600 mt-1">Kelola data ekstrakurikuler sekolah</p>
                </div>
                <button
                    onClick={() => router.push('/admin/ekstrakurikuler/tambah')}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition shadow-md hover:shadow-lg"
                >
                    <Plus size={20} />
                    Tambah Ekstrakurikuler
                </button>
            </div>

            {/* Grid Cards */}
            {ekstrakurikuler.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-12 text-center">
                    <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <Activity size={40} className="text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        Belum Ada Ekstrakurikuler
                    </h3>
                    <p className="text-gray-600 mb-4">
                        Mulai tambahkan ekstrakurikuler untuk ditampilkan di website
                    </p>
                    <button
                        onClick={() => router.push('/admin/ekstrakurikuler/tambah')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                    >
                        <Plus size={20} />
                        Tambah Ekstrakurikuler
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {ekstrakurikuler.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
                        >
                            {/* Logo Section */}
                            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 flex items-center justify-center h-48">
                                <div className="relative h-32 w-32 group-hover:scale-110 transition-transform duration-300">
                                    <Image
                                        src={item.logo}
                                        alt={item.nama}
                                        fill
                                        className="object-contain drop-shadow-lg"
                                    />
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="p-5">
                                <h3 className="text-lg font-bold text-gray-800 mb-3 text-center line-clamp-2 min-h-[3.5rem]">
                                    {item.nama}
                                </h3>

                                {/* Action Buttons */}
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => router.push(`/admin/ekstrakurikuler/edit/${item.id}`)}
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition text-sm font-medium"
                                        title="Edit"
                                    >
                                        <Edit size={16} />
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id, item.nama)}
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm font-medium"
                                        title="Hapus"
                                    >
                                        <Trash2 size={16} />
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
