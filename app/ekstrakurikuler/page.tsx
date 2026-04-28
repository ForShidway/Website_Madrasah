// app/ekstrakurikuler/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import GuestLayout from '@/src/components/guest/layout/GuestLayout';

interface Ekstrakurikuler {
    id: number;
    nama: string;
    logo: string;
}

function EkstrakurikulerContent() {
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
            }
        } catch (error) {
            console.error('Error fetching ekstrakurikuler:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Ekstrakurikuler
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Berbagai kegiatan ekstrakurikuler yang tersedia untuk mengembangkan bakat dan minat siswa
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                    </div>
                ) : ekstrakurikuler.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">Belum ada data ekstrakurikuler</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {ekstrakurikuler.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 flex flex-col items-center gap-4"
                            >
                                <div className="relative h-24 w-24">
                                    <Image
                                        src={item.logo}
                                        alt={item.nama}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <h3 className="text-center font-semibold text-gray-800">
                                    {item.nama}
                                </h3>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function EkstrakurikulerPage() {
    return (
        <GuestLayout>
            <EkstrakurikulerContent />
        </GuestLayout>
    );
}
