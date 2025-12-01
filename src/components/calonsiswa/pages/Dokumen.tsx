// src/components/calonsiswa/pages/Dokumen.tsx
'use client';

import { useState, ChangeEvent, useRef, useEffect, memo, forwardRef } from 'react';
import { Upload, FileText, Send } from 'lucide-react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage';
import { useSession } from 'next-auth/react';


// ==============================
// Interfaces
// ==============================
interface FileUpload {
  file: File | null;
  fileName: string;
  preview?: string; // Untuk preview gambar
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
  inputRef: React.RefObject<HTMLInputElement>;
}

// ==============================
// Komponen Utama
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

  // Load dari localStorage setelah siap
  useEffect(() => {
    if (isLoaded) {
      setFormData(storedData);
    }
  }, [isLoaded]);

  // Refs file input
  const ijazahRef = useRef<HTMLInputElement>(null);
  const skhuRef = useRef<HTMLInputElement>(null);
  const aktaRef = useRef<HTMLInputElement>(null);
  const kkRef = useRef<HTMLInputElement>(null);
  const fotoRef = useRef<HTMLInputElement>(null);
  const ktpRef = useRef<HTMLInputElement>(null);

  // ==============================
  // Validasi & Handler File Upload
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

  const handleFileChange = (
    field: keyof Omit<FormData, 'pernyataanSetuju'>,
    file: File | null
  ) => {
    setError(null);
    
    if (!file) {
      // File dihapus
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

    // Simpan file di state fileList
    setFileList(prev => ({
      ...prev,
      [field]: file
    }));

    // Simpan nama file di formData
    setFormData(prev => ({
      ...prev,
      [field]: { file, fileName: file.name }
    }));

    // Simpan nama file di localStorage (jangan simpan objek File)
    setStoredData(prev => ({
      ...prev,
      [field]: { file: null, fileName: file.name }
    }));
  };

  // ==============================
  // Checkbox
  // ==============================
  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const checked = e.target.checked;
    setFormData(prev => ({ ...prev, pernyataanSetuju: checked }));
    setStoredData(prev => ({ ...prev, pernyataanSetuju: checked }));
  };

  // ==============================
  // Simpan Draft
  // ==============================
  const handleSimpanDraft = () => {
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
  // Kirim Form (Semua Halaman)
  // ==============================
  const handleKirimPendaftaran = async () => {
    console.log('🚀 Memulai proses kirim pendaftaran...');
    setError(null);

    // Debug: Log fileList
    console.log('📁 Current fileList:', fileList);
    console.log('📁 Current formData:', formData);

    // 1. Cek session
    console.log('🔐 Step 1: Checking session...');
    if (!session) {
      setError('Anda harus login terlebih dahulu!');
      alert('Anda harus login terlebih dahulu!');
      return;
    }
    console.log('✅ Session valid');

    // 2. Cek pernyataan checkbox
    console.log('📝 Step 2: Checking statement checkbox...');
    if (!formData.pernyataanSetuju) {
      setError('Anda harus menyetujui pernyataan sebelum mengirim pendaftaran!');
      alert('Anda harus menyetujui pernyataan sebelum mengirim pendaftaran!');
      return;
    }
    console.log('✅ Checkbox checked');

    // 3. Cek file wajib
    console.log('📁 Step 3: Checking required files...');
    const required = [
      { key: 'ijazahSD', name: 'Ijazah SD/MI', ref: ijazahRef },
      { key: 'skhu', name: 'SKHU/SKL', ref: skhuRef },
      { key: 'aktaKelahiran', name: 'Akta Kelahiran', ref: aktaRef },
      { key: 'kartuKeluarga', name: 'Kartu Keluarga', ref: kkRef },
      { key: 'pasFoto', name: 'Pas Foto', ref: fotoRef },
      { key: 'ktpOrangTua', name: 'KTP Orang Tua/Wali', ref: ktpRef },
    ];

    // Cek menggunakan fileList (state yang menyimpan objek File)
    const missing = required
      .filter(item => {
        const hasFile = fileList[item.key] instanceof File;
        console.log(`  Checking ${item.key}:`, hasFile ? '✅' : '❌');
        return !hasFile;
      })
      .map(item => item.name);

    if (missing.length > 0) {
      const errorMessage = `Mohon upload dokumen berikut sebelum mengirim:\n\n• ${missing.join('\n• ')}`;
      setError(errorMessage);
      alert(errorMessage);
      return;
    }
    console.log('✅ All files uploaded');

    // 4. Ambil data dari localStorage dan VALIDASI
    console.log('📦 Step 4: Getting data from localStorage...');
    const dataSiswaStr = localStorage.getItem('dataSiswa');
    const dataOrangTuaStr = localStorage.getItem('dataOrangTua');
    const dataTambahanStr = localStorage.getItem('dataTambahan');

    console.log('📦 Data dari localStorage:');
    console.log('dataSiswa:', dataSiswaStr);
    console.log('dataOrangTua:', dataOrangTuaStr);
    console.log('dataTambahan:', dataTambahanStr);

    if (!dataSiswaStr || !dataOrangTuaStr || !dataTambahanStr) {
      const errorMessage = 'Mohon lengkapi semua form pendaftaran terlebih dahulu!';
      setError(errorMessage);
      alert(errorMessage);
      return;
    }

    // Validasi JSON
    try {
      JSON.parse(dataSiswaStr);
      JSON.parse(dataOrangTuaStr);
      JSON.parse(dataTambahanStr);
    } catch (err) {
      const errorMessage = 'Data form tidak valid. Mohon isi ulang form pendaftaran.';
      setError(errorMessage);
      alert(errorMessage);
      console.error('JSON parse error:', err);
      return;
    }
    console.log('✅ Data from localStorage valid');

    // 5. Konfirmasi
    console.log('❓ Step 5: Confirming with user...');
    const confirm = window.confirm(
      '⚠️ Pastikan semua data sudah benar!\n\nSetelah dikirim, data tidak dapat diubah.\n\nKirim pendaftaran sekarang?'
    );
    if (!confirm) {
      console.log('❌ User cancelled');
      return;
    }
    console.log('✅ User confirmed');

    try {
      setIsSubmitting(true);
      console.log('📤 Step 6: Sending data to API...');

      // 6. Buat FormData
      const fd = new FormData();

      // Append FILES dari fileList
      fd.append('ijazahSD', fileList.ijazahSD!);
      fd.append('skhu', fileList.skhu!);
      fd.append('aktaKelahiran', fileList.aktaKelahiran!);
      fd.append('kartuKeluarga', fileList.kartuKeluarga!);
      fd.append('pasFoto', fileList.pasFoto!);
      fd.append('ktpOrangTua', fileList.ktpOrangTua!);

      // Append JSON DATA as STRING
      fd.append('dataSiswa', dataSiswaStr);
      fd.append('dataOrangTua', dataOrangTuaStr);
      fd.append('dataTambahan', dataTambahanStr);

      console.log('📤 FormData created, sending to /api/pendaftaran/submit...');

      // 7. Kirim ke API
      const res = await fetch('/api/pendaftaran/submit', {
        method: 'POST',
        body: fd,
        // JANGAN set Content-Type header, biarkan browser set otomatis
      });

      console.log('📥 Response status:', res.status);

      const result = await res.json();
      console.log('📥 Response data:', result);

      if (!result.success) {
        const errorMessage = result.message || 'Gagal mengirim pendaftaran';
        setError(errorMessage);
        alert(errorMessage);
        return;
      }

      // 8. Sukses!
      console.log('✅ Registration successful!');
      alert(
        `✅ Pendaftaran berhasil!\n\nNomor Pendaftaran: ${result.data.noPendaftaran}\n\nSimpan nomor ini untuk cek status pendaftaran.`
      );

      // 9. Hapus localStorage
      localStorage.removeItem('dataSiswa');
      localStorage.removeItem('dataOrangTua');
      localStorage.removeItem('dataTambahan');
      localStorage.removeItem('dataDokumen');

      // 10. Redirect
      window.location.href = '/pendaftaran/berhasil';
    } catch (err) {
      console.error('❌ Error:', err);
      const errorMessage = 'Terjadi kesalahan jaringan. Mohon coba lagi.';
      setError(errorMessage);
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ==============================
  // Komponen Upload (Child)
  // ==============================
  const DocumentUploadField = memo(
    forwardRef<HTMLInputElement, DocumentUploadFieldProps>(
      ({ label, field, currentFile, onFileChange, inputRef }, ref) => {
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
          
          if (e.dataTransfer.files && e.dataTransfer.files[0]) {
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
          inputRef.current?.click();
        };

        const handleRemoveFile = () => {
          onFileChange(field, null);
          if (inputRef.current) {
            inputRef.current.value = '';
          }
        };

        return (
          <div className={`border-2 ${dragActive ? 'border-green-500 bg-green-50' : 'border-gray-300'} rounded-lg p-4 mb-4 transition-colors`}>
            <h3 className="font-medium text-gray-800 mb-3">{label} <span className="text-red-500">*</span></h3>
            
            <div 
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center"
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              {currentFile.fileName ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-center space-x-2 text-green-600">
                    <FileText className="w-5 h-5" />
                    <span className="font-medium">{currentFile.fileName}</span>
                  </div>
                  <div className="flex justify-center space-x-2">
                    <button
                      type="button"
                      onClick={handleButtonClick}
                      className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded"
                    >
                      Ganti File
                    </button>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <Upload className="w-10 h-10 text-gray-400 mx-auto" />
                  <p className="text-gray-500">Drag & drop file di sini atau</p>
                  <button
                    type="button"
                    onClick={handleButtonClick}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded"
                  >
                    Pilih File
                  </button>
                </div>
              )}
            </div>
            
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
          </div>
        );
      }
    )
  );

  // ==============================
  // Render Page
  // ==============================
  return (
    <div className="w-full">
      <div className="bg-green-100 rounded-lg p-4 mb-6 flex items-center">
        <Upload className="w-6 h-6 text-green-700 mr-3" />
        <h2 className="text-xl font-bold text-green-800">DOKUMEN YANG DILAMPIRKAN</h2>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      <div className="bg-yellow-50 border-l-4 border-yellow-600 p-4 mb-6">
        <p className="text-yellow-800 font-medium">
          ⚠️ File tidak disimpan permanen di browser. Harap upload ulang sebelum klik{' '}
          <strong>Kirim Pendaftaran</strong>.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <DocumentUploadField
          label="Fotokopi Ijazah SD/MI yang dilegalisir"
          field="ijazahSD"
          inputRef={ijazahRef}
          currentFile={formData.ijazahSD}
          onFileChange={handleFileChange}
        />

        <DocumentUploadField
          label="Fotokopi SKHU / SKL"
          field="skhu"
          inputRef={skhuRef}
          currentFile={formData.skhu}
          onFileChange={handleFileChange}
        />

        <DocumentUploadField
          label="Fotokopi Akta Kelahiran"
          field="aktaKelahiran"
          inputRef={aktaRef}
          currentFile={formData.aktaKelahiran}
          onFileChange={handleFileChange}
        />

        <DocumentUploadField
          label="Fotokopi Kartu Keluarga (KK)"
          field="kartuKeluarga"
          inputRef={kkRef}
          currentFile={formData.kartuKeluarga}
          onFileChange={handleFileChange}
        />

        <DocumentUploadField
          label="Pas Foto 3×4"
          field="pasFoto"
          inputRef={fotoRef}
          currentFile={formData.pasFoto}
          onFileChange={handleFileChange}
        />

        <DocumentUploadField
          label="Fotokopi KTP Orang Tua/Wali"
          field="ktpOrangTua"
          inputRef={ktpRef}
          currentFile={formData.ktpOrangTua}
          onFileChange={handleFileChange}
        />

        {/* ================== PERNYATAAN ================== */}
        <div className="mt-8 mb-6">
          <h3 className="text-lg font-bold text-green-800 mb-4">PERNYATAAN</h3>

          <div className="bg-green-50 border-l-4 border-green-600 p-4 mb-4">
            <p className="text-gray-700 italic">
              "Dengan ini kami menyatakan bahwa data yang kami isikan di atas benar adanya,
              dan kami bersedia mematuhi seluruh peraturan yang berlaku."
            </p>
          </div>

          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="pernyataan"
              checked={formData.pernyataanSetuju}
              onChange={handleCheckboxChange}
              className="mt-1 w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
            />
            <label htmlFor="pernyataan" className="text-gray-700 cursor-pointer">
              Saya menyetujui pernyataan di atas. <span className="text-red-500">*</span>
            </label>
          </div>
        </div>

        {/* ================== ACTION BUTTONS ================== */}
        <div className="flex justify-end space-x-4 mt-8">
          <button
            type="button"
            onClick={handleSimpanDraft}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-8 py-3 rounded-lg shadow-lg flex items-center space-x-2"
          >
            <FileText className="w-5 h-5" />
            <span>Simpan Draft</span>
          </button>

          <button
            type="button"
            onClick={handleKirimPendaftaran}
            disabled={isSubmitting}
            className="bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-3 rounded-lg shadow-lg flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
            <span>{isSubmitting ? 'Mengirim...' : 'Kirim Pendaftaran'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dokumen;