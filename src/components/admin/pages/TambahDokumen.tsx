//src/components/admin/pages/TambahDokumen.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload, Loader2, File } from 'lucide-react';
import Link from 'next/link';

const TambahDokumen = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [uploadingFile, setUploadingFile] = useState(false);
    const [formData, setFormData] = useState({
        judul: '',
        fileUrl: '',
        fileName: '',
        fileType: '',
        fileSize: 0,
    });
    const [error, setError] = useState<string | null>(null);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
            setError('Ukuran file terlalu besar. Maksimal 10MB');
            return;
        }

        // Validate file type
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'image/jpeg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            setError('Tipe file tidak didukung. Hanya PDF, Word, Excel, dan Image yang diperbolehkan');
            return;
        }

        try {
            setUploadingFile(true);
            setError(null);

            const uploadFormData = new FormData();
            uploadFormData.append('file', file);

            const res = await fetch('/api/upload', {
                method: 'POST',
                body: uploadFormData,
            });

            if (!res.ok) {
                throw new Error('Gagal upload file');
            }

            const data = await res.json();

            // Get file type from extension
            const fileType = file.name.split('.').pop()?.toLowerCase() || 'unknown';

            setFormData(prev => ({
                ...prev,
                fileUrl: data.url,
                fileName: file.name,
                fileType: fileType,
                fileSize: file.size,
            }));
        } catch (err: any) {
            setError(err.message);
        } finally {
            setUploadingFile(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.judul || !formData.fileUrl) {
            setError('Judul dan File wajib diisi');
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const res = await fetch('/api/dokumenmts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Gagal menambahkan dokumen');
            }

            alert('Dokumen berhasil ditambahkan!');
            router.push('/admin/dokumen');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6">
                <Link
                    href="/admin/dokumen"
                    className="inline-flex items-center text-blue-600 hover:text-blue-800"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Kembali
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
                <h1 className="text-2xl font-bold mb-6">Tambah Dokumen</h1>

                {error && (
                    <div className="bg-red-100 text-red-700 p-4 rounded-md mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Judul Dokumen <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Contoh: Formulir Pendaftaran 2024"
                            value={formData.judul}
                            onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            File Dokumen <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                            <div className="space-y-1 text-center">
                                {formData.fileName ? (
                                    <div className="mb-4">
                                        <div className="flex items-center justify-center gap-3 bg-green-50 p-4 rounded-lg">
                                            <File className="w-8 h-8 text-green-600" />
                                            <div className="text-left">
                                                <p className="font-medium text-gray-900">{formData.fileName}</p>
                                                <p className="text-sm text-gray-500">
                                                    {(formData.fileSize / 1024).toFixed(2)} KB
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setFormData({ ...formData, fileUrl: '', fileName: '', fileType: '', fileSize: 0 });
                                            }}
                                            className="mt-2 text-sm text-red-600 hover:text-red-800"
                                        >
                                            Hapus File
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                        <div className="flex text-sm text-gray-600">
                                            <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500">
                                                <span>Upload file</span>
                                                <input
                                                    type="file"
                                                    className="sr-only"
                                                    accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                                                    onChange={handleFileUpload}
                                                    disabled={uploadingFile}
                                                />
                                            </label>
                                        </div>
                                        <p className="text-xs text-gray-500">PDF, Word, Excel, atau Image hingga 10MB</p>
                                    </>
                                )}
                                {uploadingFile && (
                                    <div className="flex items-center justify-center">
                                        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                                        <span className="ml-2 text-sm text-gray-600">Mengupload...</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={loading || uploadingFile}
                            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                    Menyimpan...
                                </>
                            ) : (
                                'Simpan Dokumen'
                            )}
                        </button>
                        <Link
                            href="/admin/dokumen"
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

export default TambahDokumen;
