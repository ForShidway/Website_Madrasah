// src/components/calonsiswa/pages/Dokumen.tsx
'use client';

import { useState, useEffect, useRef, memo, forwardRef, ChangeEvent } from 'react';
import { Upload, FileText, Send, Download, CheckCircle, Lock, Eye, Clock, XCircle } from 'lucide-react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage'; // ✅ Auto-detect user
import { useSession } from 'next-auth/react';
import { generateFormulirPDF } from '@/src/lib/pdfGenerator';

// ==============================
// INTERFACES
// ==============================
interface FileUpload {
  file: File | null;
  fileName: string;
  preview?: string;
}

interface FormData {
  ijazahSD: FileUpload;
  skhu: FileUpload;
  aktaKelahiran: FileUpload;
  kartuKeluarga: FileUpload;
  pasFoto: FileUpload;
  ktpOrangTua: FileUpload;
  pernyataanSetuju: boolean;
}

interface DocumentUploadFieldProps {
  label: string;
  field: keyof Omit<FormData, 'pernyataanSetuju'>;
  currentFile: FileUpload;
  onFileChange: (field: keyof Omit<FormData, 'pernyataanSetuju'>, file: File | null) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  isReadOnly: boolean;
  uploadedFileName?: string;
}

interface PendaftaranBerhasilData {
  noPendaftaran: string;
  dataSiswa: any;
  dataOrangTua: any;
  dataTambahan: any;
  tanggalDaftar: string;
}

// ==============================
// KOMPONEN UPLOAD FIELD
// ==============================
const DocumentUploadField = memo(
  forwardRef<HTMLInputElement, DocumentUploadFieldProps>(
    ({ label, field, currentFile, onFileChange, inputRef, isReadOnly, uploadedFileName }, ref) => {
      const [dragActive, setDragActive] = useState(false);

      const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
          setDragActive(true);
        } else if (e.type === "dragleave") {
          setDragActive(false);
        }
      };

      const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (!isReadOnly && e.dataTransfer.files && e.dataTransfer.files[0]) {
          onFileChange(field, e.dataTransfer.files[0]);
        }
      };

      const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
          onFileChange(field, e.target.files[0]);
        }
      };

      const handleButtonClick = () => {
        if (!isReadOnly) {
          inputRef.current?.click();
        }
      };

      const handleRemoveFile = () => {
        if (!isReadOnly) {
          onFileChange(field, null);
          if (inputRef.current) {
            inputRef.current.value = '';
          }
        }
      };

      return (
        <div className={`border-2 ${
          isReadOnly 
            ? 'border-gray-300 bg-gray-50' 
            : dragActive ? 'border-green-500 bg-green-50' : 'border-gray-300'
        } rounded-lg p-4 mb-4 transition-colors`}>
          <h3 className="font-medium text-gray-800 mb-3">
            {label} {!isReadOnly && <span className="text-red-500">*</span>}
          </h3>
          
          <div 
            className={`border-2 border-dashed ${
              isReadOnly ? 'border-gray-300 bg-gray-100' : 'border-gray-300'
            } rounded-lg p-6 text-center`}
            onDragEnter={isReadOnly ? undefined : handleDrag}
            onDragLeave={isReadOnly ? undefined : handleDrag}
            onDragOver={isReadOnly ? undefined : handleDrag}
            onDrop={isReadOnly ? undefined : handleDrop}
          >
            {isReadOnly && uploadedFileName ? (
              // READ-ONLY MODE: Tampilkan file yang sudah diupload
              <div className="space-y-3">
                <div className="flex items-center justify-center space-x-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">{uploadedFileName}</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-600 text-sm">
                  <Lock className="w-4 h-4" />
                  <span>File telah diupload</span>
                </div>
              </div>
            ) : currentFile.fileName ? (
              // NORMAL MODE: File sudah dipilih
              <div className="space-y-3">
                <div className="flex items-center justify-center space-x-2 text-green-600">
                  <FileText className="w-5 h-5" />
                  <span className="font-medium">{currentFile.fileName}</span>
                </div>
                {!isReadOnly && (
                  <div className="flex justify-center space-x-2">
                    <button
                      type="button"
                      onClick={handleButtonClick}
                      className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded transition-all"
                    >
                      Ganti File
                    </button>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded transition-all"
                    >
                      Hapus
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // NORMAL MODE: Belum ada file
              <div className="space-y-3">
                <Upload className="w-10 h-10 text-gray-400 mx-auto" />
                <p className="text-gray-500">Drag & drop file di sini atau</p>
                {!isReadOnly && (
                  <button
                    type="button"
                    onClick={handleButtonClick}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded transition-all"
                  >
                    Pilih File
                  </button>
                )}
              </div>
            )}
          </div>
          
          {!isReadOnly && (
            <>
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleChange}
                className="hidden"
              />
              
              <p className="text-xs text-gray-500 mt-2">
                Format: PDF, JPG, PNG (Max. 2MB)
              </p>
            </>
          )}
        </div>
      );
    }
  )
);

DocumentUploadField.displayName = 'DocumentUploadField';

// ==============================
// KOMPONEN UTAMA
// ==============================
const Dokumen = () => {
  const { data: session } = useSession();

  const [storedData, setStoredData, isLoaded] = useLocalStorage<FormData>('dataDokumen', {
    ijazahSD: { file: null, fileName: '' },
    skhu: { file: null, fileName: '' },
    aktaKelahiran: { file: null, fileName: '' },
    kartuKeluarga: { file: null, fileName: '' },
    pasFoto: { file: null, fileName: '' },
    ktpOrangTua: { file: null, fileName: '' },
    pernyataanSetuju: false,
  });

  const [formData, setFormData] = useState<FormData>(storedData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileList, setFileList] = useState<Record<string, File | null>>({});
  
  // STATE UNTUK READ-ONLY MODE
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [statusInfo, setStatusInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // STATE UNTUK DATA PENDAFTARAN BERHASIL (untuk download PDF)
  const [pendaftaranBerhasil, setPendaftaranBerhasil] = useState<PendaftaranBerhasilData | null>(null);

  // Check status pendaftaran
  useEffect(() => {
    checkPendaftaranStatus();
  }, []);

  // Load dari localStorage
  useEffect(() => {
    if (!isReadOnly && isLoaded) {
      setFormData(storedData);
    }
  }, [isLoaded, storedData, isReadOnly]);

  // Refs untuk file input
  const ijazahRef = useRef<HTMLInputElement>(null);
  const skhuRef = useRef<HTMLInputElement>(null);
  const aktaRef = useRef<HTMLInputElement>(null);
  const kkRef = useRef<HTMLInputElement>(null);
  const fotoRef = useRef<HTMLInputElement>(null);
  const ktpRef = useRef<HTMLInputElement>(null);

  // ==============================
  // CEK STATUS PENDAFTARAN
  // ==============================
  const checkPendaftaranStatus = async () => {
    try {
      const res = await fetch('/api/pendaftaran/status');
      const data = await res.json();

      if (data.success && data.sudahDaftar) {
        setIsReadOnly(true);
        setStatusInfo(data.data);
        
        // Set pendaftaranBerhasil untuk tombol download
        setPendaftaranBerhasil({
          noPendaftaran: data.data.noPendaftaran,
          dataSiswa: data.data.dataSiswa,
          dataOrangTua: data.data.dataOrangTua,
          dataTambahan: data.data.dataTambahan,
          tanggalDaftar: data.data.tanggalDaftar,
        });
      }
    } catch (error) {
      console.error('Error checking status:', error);
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // VALIDASI FILE
  // ==============================
  const validateFile = (file: File) => {
    if (file.size > 2 * 1024 * 1024) {
      setError('Ukuran file maksimal 2MB!');
      return false;
    }

    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
      setError('Format file harus PDF, JPG, atau PNG!');
      return false;
    }
    return true;
  };

  // ==============================
  // HANDLE FILE CHANGE
  // ==============================
  const handleFileChange = (
    field: keyof Omit<FormData, 'pernyataanSetuju'>,
    file: File | null
  ) => {
    if (isReadOnly) return;

    setError(null);
    
    if (!file) {
      setFormData(prev => ({
        ...prev,
        [field]: { file: null, fileName: '' }
      }));
      setFileList(prev => ({
        ...prev,
        [field]: null
      }));
      setStoredData(prev => ({
        ...prev,
        [field]: { file: null, fileName: '' }
      }));
      return;
    }

    if (!validateFile(file)) return;

    setFileList(prev => ({
      ...prev,
      [field]: file
    }));

    setFormData(prev => ({
      ...prev,
      [field]: { file, fileName: file.name }
    }));

    setStoredData(prev => ({
      ...prev,
      [field]: { file: null, fileName: file.name }
    }));
  };

  // ==============================
  // HANDLE CHECKBOX
  // ==============================
  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (isReadOnly) return;

    setError(null);
    const checked = e.target.checked;
    setFormData(prev => ({ ...prev, pernyataanSetuju: checked }));
    setStoredData(prev => ({ ...prev, pernyataanSetuju: checked }));
  };

  // ==============================
  // SIMPAN DRAFT
  // ==============================
  const handleSimpanDraft = () => {
    if (isReadOnly) {
      alert('Data sudah terkunci. Anda tidak dapat mengubah data pendaftaran.');
      return;
    }

    setError(null);
    setStoredData({
      ijazahSD: { file: null, fileName: formData.ijazahSD.fileName },
      skhu: { file: null, fileName: formData.skhu.fileName },
      aktaKelahiran: { file: null, fileName: formData.aktaKelahiran.fileName },
      kartuKeluarga: { file: null, fileName: formData.kartuKeluarga.fileName },
      pasFoto: { file: null, fileName: formData.pasFoto.fileName },
      ktpOrangTua: { file: null, fileName: formData.ktpOrangTua.fileName },
      pernyataanSetuju: formData.pernyataanSetuju,
    });

    alert('Data dokumen berhasil disimpan sebagai draft!');
  };

  // ==============================
  // KIRIM PENDAFTARAN
  // ==============================
  const handleKirimPendaftaran = async () => {
    console.log('🚀 Memulai proses kirim pendaftaran...');
    setError(null);

    if (!session) {
      setError('Anda harus login terlebih dahulu!');
      alert('Anda harus login terlebih dahulu!');
      return;
    }

    if (!formData.pernyataanSetuju) {
      setError('Anda harus menyetujui pernyataan sebelum mengirim pendaftaran!');
      alert('Anda harus menyetujui pernyataan sebelum mengirim pendaftaran!');
      return;
    }

    const required = [
      { key: 'ijazahSD', name: 'Ijazah SD/MI' },
      { key: 'skhu', name: 'SKHU/SKL' },
      { key: 'aktaKelahiran', name: 'Akta Kelahiran' },
      { key: 'kartuKeluarga', name: 'Kartu Keluarga' },
      { key: 'pasFoto', name: 'Pas Foto' },
      { key: 'ktpOrangTua', name: 'KTP Orang Tua/Wali' },
    ];

    const missing = required
      .filter(item => !(fileList[item.key] instanceof File))
      .map(item => item.name);

    if (missing.length > 0) {
      const errorMessage = `Mohon upload dokumen berikut sebelum mengirim:\n\n• ${missing.join('\n• ')}`;
      setError(errorMessage);
      alert(errorMessage);
      return;
    }

    const dataSiswaStr = localStorage.getItem(`dataSiswa_user_${session.user.id}`);
    const dataOrangTuaStr = localStorage.getItem(`dataOrangTua_user_${session.user.id}`);
    const dataTambahanStr = localStorage.getItem(`dataTambahan_user_${session.user.id}`);

    if (!dataSiswaStr || !dataOrangTuaStr || !dataTambahanStr) {
      const errorMessage = 'Mohon lengkapi semua form pendaftaran terlebih dahulu!';
      setError(errorMessage);
      alert(errorMessage);
      return;
    }

    try {
      JSON.parse(dataSiswaStr);
      JSON.parse(dataOrangTuaStr);
      JSON.parse(dataTambahanStr);
    } catch (err) {
      const errorMessage = 'Data form tidak valid. Mohon isi ulang form pendaftaran.';
      setError(errorMessage);
      alert(errorMessage);
      return;
    }

    const confirm = window.confirm(
      '⚠️ Pastikan semua data sudah benar!\n\nSetelah dikirim, data tidak dapat diubah.\n\nKirim pendaftaran sekarang?'
    );
    if (!confirm) return;

    try {
      setIsSubmitting(true);

      const fd = new FormData();
      fd.append('ijazahSD', fileList.ijazahSD!);
      fd.append('skhu', fileList.skhu!);
      fd.append('aktaKelahiran', fileList.aktaKelahiran!);
      fd.append('kartuKeluarga', fileList.kartuKeluarga!);
      fd.append('pasFoto', fileList.pasFoto!);
      fd.append('ktpOrangTua', fileList.ktpOrangTua!);
      fd.append('dataSiswa', dataSiswaStr);
      fd.append('dataOrangTua', dataOrangTuaStr);
      fd.append('dataTambahan', dataTambahanStr);

      const res = await fetch('/api/pendaftaran/submit', {
        method: 'POST',
        body: fd,
      });

      const result = await res.json();

      if (!result.success) {
        const errorMessage = result.message || 'Gagal mengirim pendaftaran';
        setError(errorMessage);
        alert(errorMessage);
        return;
      }

      // ✅ SUKSES - Set data untuk download PDF dan read-only mode
      const pendaftaranData: PendaftaranBerhasilData = {
        noPendaftaran: result.data.noPendaftaran,
        dataSiswa: JSON.parse(dataSiswaStr),
        dataOrangTua: JSON.parse(dataOrangTuaStr),
        dataTambahan: JSON.parse(dataTambahanStr),
        tanggalDaftar: new Date().toISOString(),
      };
      
      setPendaftaranBerhasil(pendaftaranData);
      setIsReadOnly(true);
      setStatusInfo({
        noPendaftaran: result.data.noPendaftaran,
        status: 'PENDING'
      });

      alert(
        `✅ Pendaftaran berhasil!\n\nNomor Pendaftaran: ${result.data.noPendaftaran}\n\nAnda bisa mengunduh formulir pendaftaran sekarang.`
      );

      // Hapus localStorage draft
      localStorage.removeItem(`dataSiswa_user_${session.user.id}`);
      localStorage.removeItem(`dataOrangTua_user_${session.user.id}`);
      localStorage.removeItem(`dataTambahan_user_${session.user.id}`);
      localStorage.removeItem(`dataDokumen_user_${session.user.id}`);

    } catch (err) {
      console.error('❌ Error:', err);
      const errorMessage = 'Terjadi kesalahan jaringan. Mohon coba lagi.';
      setError(errorMessage);
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusProps = (status: string) => {
    switch (status) {
      case 'DITERIMA':
        return {
          bgColor: 'bg-green-50',
          borderColor: 'border-green-600',
          Icon: CheckCircle,
          iconColor: 'text-green-600',
          title: 'Data Pendaftaran Telah Diterima',
          titleColor: 'text-green-800',
          textColor: 'text-green-700',
          statusTextColor: 'text-green-600 font-bold',
        };
      case 'DITOLAK':
        return {
          bgColor: 'bg-red-50',
          borderColor: 'border-red-600',
          Icon: XCircle,
          iconColor: 'text-red-600',
          title: 'Pendaftaran Anda Ditolak',
          titleColor: 'text-red-800',
          textColor: 'text-red-700',
          statusTextColor: 'text-red-600 font-bold',
        };
      default: // PENDING
        return {
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-600',
          Icon: Clock,
          iconColor: 'text-yellow-600',
          title: 'Data Pendaftaran Sedang Diproses',
          titleColor: 'text-yellow-800',
          textColor: 'text-yellow-700',
          statusTextColor: 'text-yellow-600 font-bold',
        };
    }
  };

  // ==============================
  // HANDLE DOWNLOAD FORMULIR
  // ==============================
  const handleDownloadFormulir = () => {
    if (!pendaftaranBerhasil) {
      alert('Data pendaftaran tidak tersedia!');
      return;
    }

    try {
      generateFormulirPDF(pendaftaranBerhasil);
      alert('✅ Formulir berhasil diunduh!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('❌ Gagal membuat PDF. Silakan coba lagi.');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
      </div>
    );
  }

  // ==============================
  // RENDER
  // ==============================
  return (
    <div className="w-full">
      {/* HEADER */}
      <div className={`${isReadOnly ? 'bg-gray-100' : 'bg-green-100'} rounded-lg p-4 mb-6 flex items-center justify-between`}>
        <div className="flex items-center">
          {isReadOnly ? <Lock className="w-6 h-6 text-gray-700 mr-3" /> : <Upload className="w-6 h-6 text-green-700 mr-3" />}
          <h2 className={`text-xl font-bold ${isReadOnly ? 'text-gray-800' : 'text-green-800'}`}>
            DOKUMEN YANG DILAMPIRKAN
          </h2>
        </div>
        {isReadOnly && (
          <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-sm font-semibold text-gray-700">Terkunci</span>
          </div>
        )}
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <p className="text-red-700 whitespace-pre-line">{error}</p>
        </div>
      )}

      {/* STATUS INFO + TOMBOL DOWNLOAD */}
      {isReadOnly && statusInfo && (() => {
        const statusProps = getStatusProps(statusInfo.status);
        return (
          <div className={`${statusProps.bgColor} border-l-4 ${statusProps.borderColor} p-4 mb-6 rounded-md`}>
            <div className="flex items-start space-x-3">
              <statusProps.Icon className={`w-6 h-6 ${statusProps.iconColor} flex-shrink-0 mt-0.5`} />
              <div className="flex-1">
                <p className={`font-semibold ${statusProps.titleColor} mb-1`}>{statusProps.title}</p>
                <p className={`text-sm ${statusProps.textColor}`}>No. Pendaftaran: <strong>{statusInfo.noPendaftaran}</strong></p>
                <p className={`text-sm ${statusProps.textColor} mb-3`}>Status: <strong className={statusProps.statusTextColor}>{statusInfo.status}</strong></p>
                <p className={`text-xs italic ${statusProps.textColor} mb-4`}>
                  Dokumen di bawah ini sudah diupload dan tidak dapat diubah.
                </p>
                
                {/* TOMBOL DOWNLOAD */}
                {pendaftaranBerhasil && (
                  <button
                    onClick={handleDownloadFormulir}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 transition-all transform hover:scale-105"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download Formulir Pendaftaran (PDF)</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* WARNING - FILE TIDAK PERMANEN */}
      {!isReadOnly && (
        <div className="bg-yellow-50 border-l-4 border-yellow-600 p-4 mb-6">
          <p className="text-yellow-800 font-medium">
            ⚠️ File tidak disimpan permanen di browser. Harap upload ulang sebelum klik{' '}
            <strong>Kirim Pendaftaran</strong>.
          </p>
        </div>
      )}

      {/* FORM UPLOAD DOKUMEN */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <DocumentUploadField
          label="Fotokopi Ijazah SD/MI yang dilegalisir"
          field="ijazahSD"
          inputRef={ijazahRef}
          currentFile={formData.ijazahSD}
          onFileChange={handleFileChange}
          isReadOnly={isReadOnly}
          uploadedFileName={statusInfo?.dokumen?.fotoIjazah ? 'Ijazah_SD.pdf' : undefined}
        />

        <DocumentUploadField
          label="Fotokopi SKHU / SKL"
          field="skhu"
          inputRef={skhuRef}
          currentFile={formData.skhu}
          onFileChange={handleFileChange}
          isReadOnly={isReadOnly}
          uploadedFileName={statusInfo?.dokumen?.fotoSKHU ? 'SKHU.pdf' : undefined}
        />

        <DocumentUploadField
          label="Fotokopi Akta Kelahiran"
          field="aktaKelahiran"
          inputRef={aktaRef}
          currentFile={formData.aktaKelahiran}
          onFileChange={handleFileChange}
          isReadOnly={isReadOnly}
          uploadedFileName={statusInfo?.dokumen?.fotoAktaKelahiran ? 'Akta_Kelahiran.pdf' : undefined}
        />

        <DocumentUploadField
          label="Fotokopi Kartu Keluarga (KK)"
          field="kartuKeluarga"
          inputRef={kkRef}
          currentFile={formData.kartuKeluarga}
          onFileChange={handleFileChange}
          isReadOnly={isReadOnly}
          uploadedFileName={statusInfo?.dokumen?.fotoKartuKeluarga ? 'Kartu_Keluarga.pdf' : undefined}
        />

        <DocumentUploadField
          label="Pas Foto 3×4 (3 lembar)"
          field="pasFoto"
          inputRef={fotoRef}
          currentFile={formData.pasFoto}
          onFileChange={handleFileChange}
          isReadOnly={isReadOnly}
          uploadedFileName={statusInfo?.dokumen?.pasFoto ? 'Pas_Foto.jpg' : undefined}
        />

        <DocumentUploadField
          label="Fotokopi KTP Orang Tua/Wali"
          field="ktpOrangTua"
          inputRef={ktpRef}
          currentFile={formData.ktpOrangTua}
          onFileChange={handleFileChange}
          isReadOnly={isReadOnly}
          uploadedFileName={statusInfo?.dokumen?.fotoKTPOrangTua ? 'KTP_Orang_Tua.pdf' : undefined}
        />

        {/* PERNYATAAN */}
        <div className="mt-8 mb-6">
          <h3 className="text-lg font-bold text-green-800 mb-4">PERNYATAAN</h3>

          <div className={`${isReadOnly ? 'bg-gray-100' : 'bg-green-50'} border-l-4 border-green-600 p-4 mb-4`}>
            <p className="text-gray-700 italic">
              "Dengan ini kami menyatakan bahwa data yang kami isikan di atas benar adanya,
              dan kami bersedia mematuhi seluruh peraturan yang berlaku di MTsS Koto Laweh Puncak Alai."
            </p>
          </div>

          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="pernyataan"
              checked={formData.pernyataanSetuju}
              onChange={handleCheckboxChange}
              disabled={isReadOnly}
              className={`mt-1 w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500 ${
                isReadOnly ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
              }`}
            />
            <label htmlFor="pernyataan" className={`text-gray-700 ${isReadOnly ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
              Saya menyetujui pernyataan di atas. {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        {!isReadOnly ? (
          <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 mt-8">
            <button
              type="button"
              onClick={handleSimpanDraft}
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-8 py-3 rounded-lg shadow-lg flex items-center justify-center space-x-2 transition-all"
            >
              <FileText className="w-5 h-5" />
              <span>Simpan Draft</span>
            </button>

            <button
              type="button"
              onClick={handleKirimPendaftaran}
              disabled={isSubmitting}
              className="bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-3 rounded-lg shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Send className="w-5 h-5" />
              <span>{isSubmitting ? 'Mengirim...' : 'Kirim Pendaftaran'}</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 flex justify-center">
            <div className="bg-gray-100 border-2 border-gray-300 rounded-lg px-6 py-3 flex items-center space-x-2">
              <Lock className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Data Terkunci - Tidak Dapat Diubah</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dokumen;