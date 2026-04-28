// src/components/admin/pages/EditEkstrakurikuler.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload } from 'lucide-react';
import Image from 'next/image';

interface EditEkstrakurikulerProps {
    id: string;
}

export default function EditEkstrakurikuler({ id }: EditEkstrakurikulerProps) {
    const router = useRouter();
    const [nama, setNama] = useState('');
    const [currentLogo, setCurrentLogo] = useState('');
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [logoPreview, setLogoPreview] = useState<string>('');
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchEkskul();
    }, [id]);

    const fetchEkskul = async () => {
        try {
            const res = await fetch(`/api/ekstrakurikuler/${id}`);
            const data = await res.json();

            if (data.success) {
                setNama(data.data.nama);
                setCurrentLogo(data.data.logo);
                setLogoPreview(data.data.logo);
            } else {
                alert('Gagal mengambil data ekstrakurikuler');
                router.back();
            }
        } catch (error) {
            console.error('Error fetching ekstrakurikuler:', error);
            alert('Terjadi kesalahan');
            router.back();
        } finally {
            setLoading(false);
        }
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                alert('File harus berupa gambar');
                return;
            }

            if (file.size > 2 * 1024 * 1024) {
                alert('Ukuran file maksimal 2MB');
                return;
            }

            setLogoFile(file);

            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!nama.trim()) {
            alert('Nama ekstrakurikuler harus diisi');
            return;
        }

        try {
            let logoUrl = currentLogo;

            // Upload logo baru jika ada
            if (logoFile) {
                setUploading(true);

                const formData = new FormData();
                formData.append('file', logoFile);

                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                });

                const uploadData = await uploadRes.json();

                if (!uploadData.success) {
                    throw new Error(uploadData.message || 'Gagal mengupload logo');
                }

                logoUrl = uploadData.url;
            }

            setUploading(false);
            setSubmitting(true);

            // Update data ekstrakurikuler
            const res = await fetch(`/api/ekstrakurikuler/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nama: nama.trim(),
                    logo: logoUrl,
                }),
            });

            const data = await res.json();

            if (data.success) {
                alert('Ekstrakurikuler berhasil diupdate');
                router.push('/admin/ekstrakurikuler');
            } else {
                throw new Error(data.message || 'Gagal mengupdate ekstrakurikuler');
            }
        } catch (error: any) {
            console.error('Error:', error);
            alert(error.message || 'Terjadi kesalahan');
        } finally {
            setUploading(false);
            setSubmitting(false);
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
            <div className="flex items-center gap-4">
                <button
                    onClick={() => router.back()}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-2xl font-bold text-gray-800">Edit Ekstrakurikuler</h1>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-6">
                {/* Nama */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Ekstrakurikuler <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        placeholder="Contoh: Pramuka, Basket, Komputer"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        required
                    />
                </div>

                {/* Logo Upload */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Logo
                    </label>
                    <div className="space-y-4">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleLogoChange}
                            className="hidden"
                            id="logo-upload"
                        />
                        <label
                            htmlFor="logo-upload"
                            className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-emerald-500 cursor-pointer transition"
                        >
                            <Upload size={20} />
                            {logoFile ? 'Ubah Logo' : 'Ganti Logo'}
                        </label>

                        {logoPreview && (
                            <div className="relative h-32 w-32 mx-auto">
                                <Image
                                    src={logoPreview}
                                    alt="Preview logo"
                                    fill
                                    className="object-contain rounded"
                                />
                            </div>
                        )}

                        <p className="text-sm text-gray-500">
                            {logoFile ? 'Logo baru akan diupload saat menyimpan' : 'Upload logo baru jika ingin mengubah'}
                        </p>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={uploading || submitting}
                        className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {uploading ? 'Mengupload...' : submitting ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </button>
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                    >
                        Batal
                    </button>
                </div>
            </form>
        </div>
    );
}
