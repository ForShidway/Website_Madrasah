//src/components/guest/pages/DokumenView.tsx
'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { X, Download, Eye, FileText, FileSpreadsheet, File as FileIcon } from 'lucide-react';

interface DokumenViewProps {
    isOpen: boolean;
    onClose: () => void;
    dokumen: {
        id: number;
        judul: string;
        fileUrl: string;
        fileName: string;
        fileType: string;
        fileSize: number;
        downloadCount: number;
    } | null;
}

const DokumenView = ({ isOpen, onClose, dokumen }: DokumenViewProps) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen || !dokumen) return null;

    const getFileIcon = () => {
        const type = dokumen.fileType.toLowerCase();
        if (type === 'pdf') return <FileText className="w-16 h-16 text-red-500" />;
        if (type === 'docx' || type === 'doc') return <FileText className="w-16 h-16 text-blue-500" />;
        if (type === 'xlsx' || type === 'xls') return <FileSpreadsheet className="w-16 h-16 text-green-500" />;
        if (type === 'jpg' || type === 'jpeg' || type === 'png') return <Image src={dokumen.fileUrl} alt={dokumen.judul} width={200} height={200} className="rounded-lg" />;
        return <FileIcon className="w-16 h-16 text-gray-500" />;
    };

    const canPreview = () => {
        const type = dokumen.fileType.toLowerCase();
        return type === 'pdf' || type === 'jpg' || type === 'jpeg' || type === 'png';
    };

    const handleDownload = async () => {
        try {
            // Increment download counter
            await fetch(`/api/dokumenmts/${dokumen.id}`, { method: 'PATCH' });

            // Download file
            const link = document.createElement('a');
            link.href = dokumen.fileUrl;
            link.download = dokumen.fileName;
            link.click();
        } catch (error) {
            console.error('Download failed:', error);
            alert('Gagal mendownload file');
        }
    };

    const handlePreview = () => {
        window.open(dokumen.fileUrl, '_blank');
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Dark Overlay */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>

                {/* Content */}
                <div className="p-8">
                    {/* File Icon/Preview */}
                    <div className="flex justify-center mb-6">
                        {getFileIcon()}
                    </div>

                    {/* Document Info */}
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">{dokumen.judul}</h2>
                        <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold uppercase">
                                {dokumen.fileType}
                            </span>
                            <span>{formatFileSize(dokumen.fileSize)}</span>
                            <span className="flex items-center gap-1">
                                <Download className="w-4 h-4" />
                                {dokumen.downloadCount} unduhan
                            </span>
                        </div>
                    </div>

                    {/* Preview Message for non-previewable files */}
                    {!canPreview() && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-center">
                            <p className="text-yellow-800 text-sm">
                                Preview tidak tersedia untuk tipe file ini. Silakan unduh untuk membuka.
                            </p>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                        {canPreview() ? (
                            <button
                                onClick={handlePreview}
                                className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 font-semibold"
                            >
                                <Eye className="w-5 h-5" />
                                Lihat Dokumen
                            </button>
                        ) : (
                            <div className="flex-1" />
                        )}
                        <button
                            onClick={handleDownload}
                            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 font-semibold"
                        >
                            <Download className="w-5 h-5" />
                            Unduh
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DokumenView;
