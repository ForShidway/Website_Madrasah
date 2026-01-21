//src/components/guest/pages/DokumenGuest.tsx
'use client';

import { useState, useEffect } from 'react';
import { Loader2, FileText, FileSpreadsheet, File, Image as ImageIcon, Download, Eye } from 'lucide-react';
import DokumenView from './DokumenView';

interface DokumenItem {
    id: number;
    judul: string;
    fileUrl: string;
    fileName: string;
    fileType: string;
    fileSize: number;
    downloadCount: number;
    createdAt: string;
}

const DokumenGuest = () => {
    const [dokumen, setDokumen] = useState<DokumenItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedDokumen, setSelectedDokumen] = useState<DokumenItem | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchDokumen = async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await fetch('/api/dokumenmts');

                if (!res.ok) {
                    throw new Error('Gagal mengambil data dokumen');
                }

                const data = await res.json();
                setDokumen(data);
            } catch (err: any) {
                console.error('Fetch error:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDokumen();
    }, []);

    const openModal = (item: DokumenItem) => {
        setSelectedDokumen(item);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedDokumen(null), 300);
    };

    const handlePreview = (item: DokumenItem) => {
        window.open(item.fileUrl, '_blank');
    };

    const handleDownload = async (item: DokumenItem) => {
        try {
            // Increment download counter
            await fetch(`/api/dokumenmts/${item.id}`, { method: 'PATCH' });

            // Download file
            const link = document.createElement('a');
            link.href = item.fileUrl;
            link.download = item.fileName;
            link.click();

            // Refresh data
            const res = await fetch('/api/dokumenmts');
            if (res.ok) {
                const data = await res.json();
                setDokumen(data);
            }
        } catch (error) {
            console.error('Download failed:', error);
        }
    };

    const getFileIcon = (fileType: string) => {
        const type = fileType.toLowerCase();
        if (type === 'pdf') return <FileText className="w-24 h-24 text-red-500" />;
        if (type === 'docx' || type === 'doc') return <FileText className="w-24 h-24 text-blue-500" />;
        if (type === 'xlsx' || type === 'xls') return <FileSpreadsheet className="w-24 h-24 text-green-500" />;
        if (type === 'jpg' || type === 'jpeg' || type === 'png') return <ImageIcon className="w-24 h-24 text-purple-500" />;
        return <File className="w-24 h-24 text-gray-500" />;
    };

    const canPreview = (fileType: string) => {
        const type = fileType.toLowerCase();
        return type === 'pdf' || type === 'jpg' || type === 'jpeg' || type === 'png';
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center py-20">
                        <Loader2 className="w-12 h-12 animate-spin mx-auto text-green-600" />
                        <p className="mt-4 text-gray-600">Memuat dokumen...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16">
                <div className="container mx-auto px-4">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                            </svg>
                            Dokumen Sekolah
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Pusat <span className="text-green-600">Dokumen</span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Kumpulan dokumen penting MTsS Puncak Alai yang dapat diunduh
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6 max-w-2xl mx-auto">
                            {error}
                        </div>
                    )}

                    {/* Grid Dokumen */}
                    {dokumen.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8">
                            {dokumen.map((item) => (
                                <div
                                    key={item.id}
                                    className="group relative rounded-lg p-4 transition-all duration-300 cursor-pointer flex flex-col items-center"
                                >
                                    {/* File Icon */}
                                    <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                        {getFileIcon(item.fileType)}
                                    </div>

                                    {/* File Name */}
                                    <p className="text-sm font-medium text-gray-900 text-center line-clamp-2 w-full mb-2">
                                        {item.judul}
                                    </p>

                                    {/* File Info */}
                                    <div className="flex flex-col items-center gap-1">
                                        <span className="text-xs text-gray-600 uppercase font-bold bg-gray-100 px-2 py-1 rounded">
                                            {item.fileType}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {formatFileSize(item.fileSize)}
                                        </span>
                                    </div>

                                    {/* Hover Overlay with Actions */}
                                    <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg flex flex-col items-center justify-center gap-3 p-4">
                                        {canPreview(item.fileType) && (
                                            <button
                                                onClick={() => handlePreview(item)}
                                                className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2.5 rounded-lg hover:bg-gray-100 transition-colors shadow-lg w-full justify-center font-semibold"
                                            >
                                                <Eye className="w-5 h-5" />
                                                <span className="text-sm">Preview</span>
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDownload(item)}
                                            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2.5 rounded-lg hover:bg-green-700 transition-colors shadow-lg w-full justify-center font-semibold"
                                        >
                                            <Download className="w-5 h-5" />
                                            <span className="text-sm">Unduh</span>
                                        </button>
                                        <div className="mt-2 text-center">
                                            <p className="text-white text-xs font-medium">{item.downloadCount} kali diunduh</p>
                                            <p className="text-gray-300 text-xs mt-1">
                                                {new Date(item.createdAt).toLocaleDateString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    year: 'numeric',
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <File className="w-12 h-12 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-700 mb-2">Belum Ada Dokumen</h3>
                            <p className="text-gray-500">Dokumen akan ditampilkan di sini</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            <DokumenView
                isOpen={isModalOpen}
                onClose={closeModal}
                dokumen={selectedDokumen}
            />
        </>
    );
};

export default DokumenGuest;
