// src/components/calonsiswa/pages/Dokumen.tsx
'use client';

import { useState, ChangeEvent, useRef, RefObject, useEffect, memo, forwardRef } from 'react';
import { Upload, FileText, Send } from 'lucide-react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage';
import { useSession } from 'next-auth/react';

// ==============================
// Interfaces
// ==============================
interface FileUpload {
  file: File | null;
  fileName: string;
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
  onFileChange: (field: keyof Omit<FormData, 'pernyataanSetuju'>, e: ChangeEvent<HTMLInputElement>) => void;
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
      alert('Ukuran file maksimal 2MB!');
      return false;
    }

    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
      alert('Format file harus PDF, JPG, atau PNG!');
      return false;
    }
    return true;
  };

  const handleFileChange = (
    field: keyof Omit<FormData, 'pernyataanSetuju'>,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!validateFile(file)) return;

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
  // Checkbox
  // ==============================
  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setFormData(prev => ({ ...prev, pernyataanSetuju: checked }));
    setStoredData(prev => ({ ...prev, pernyataanSetuju: checked }));
  };

  // ==============================
  // Simpan Draft
  // ==============================
  const handleSimpanDraft = () => {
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
    // 1. Cek session
    if (!session) {
      alert('Anda harus login terlebih dahulu!');
      return;
    }

    // 2. Cek file wajib
    const required = [
      { ref: ijazahRef, name: 'Ijazah SD/MI' },
      { ref: skhuRef, name: 'SKHU/SKL' },
      { ref: aktaRef, name: 'Akta Kelahiran' },
      { ref: kkRef, name: 'Kartu Keluarga' },
      { ref: fotoRef, name: 'Pas Foto' },
      { ref: ktpRef, name: 'KTP Orang Tua/Wali' },
    ];

    const missing = required
      .filter(item => !item.ref.current?.files?.length)
      .map(item => item.name);

    if (missing.length > 0) {
      alert(
        `Mohon upload ulang dokumen berikut sebelum mengirim:\n\n• ${missing.join('\n• ')}`
      );
      return;
    }

    // 3. Cek pernyataan
    if (!formData.pernyataanSetuju) {
      alert('Anda harus menyetujui pernyataan!');
      return;
    }

    // 4. Ambil data dari localStorage dan VALIDASI
    const dataSiswaStr = localStorage.getItem('dataSiswa');
    const dataOrangTuaStr = localStorage.getItem('dataOrangTua');
    const dataTambahanStr = localStorage.getItem('dataTambahan');

    console.log('📦 Data dari localStorage:');
    console.log('dataSiswa:', dataSiswaStr);
    console.log('dataOrangTua:', dataOrangTuaStr);
    console.log('dataTambahan:', dataTambahanStr);

    if (!dataSiswaStr || !dataOrangTuaStr || !dataTambahanStr) {
      alert('Mohon lengkapi semua form pendaftaran terlebih dahulu!');
      return;
    }

    // Validasi JSON
    try {
      JSON.parse(dataSiswaStr);
      JSON.parse(dataOrangTuaStr);
      JSON.parse(dataTambahanStr);
    } catch (err) {
      alert('Data form tidak valid. Mohon isi ulang form pendaftaran.');
      console.error('JSON parse error:', err);
      return;
    }

    // 5. Konfirmasi
    const confirm = window.confirm(
      '⚠️ Pastikan semua data sudah benar!\n\nSetelah dikirim, data tidak dapat diubah.\n\nKirim pendaftaran sekarang?'
    );
    if (!confirm) return;

    try {
      setIsSubmitting(true);

      // 6. Buat FormData
      const fd = new FormData();

      // Append FILES
      fd.append('ijazahSD', ijazahRef.current!.files![0]);
      fd.append('skhu', skhuRef.current!.files![0]);
      fd.append('aktaKelahiran', aktaRef.current!.files![0]);
      fd.append('kartuKeluarga', kkRef.current!.files![0]);
      fd.append('pasFoto', fotoRef.current!.files![0]);
      fd.append('ktpOrangTua', ktpRef.current!.files![0]);

      // Append JSON DATA as STRING
      fd.append('dataSiswa', dataSiswaStr);
      fd.append('dataOrangTua', dataOrangTuaStr);
      fd.append('dataTambahan', dataTambahanStr);

      console.log('📤 Mengirim FormData ke /api/pendaftaran/submit...');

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
        alert(result.message || 'Gagal mengirim pendaftaran');
        return;
      }

      // 8. Sukses!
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
      alert('Terjadi kesalahan jaringan. Mohon coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ==============================
  // Komponen Upload (Child)
  // ==============================
  const DocumentUploadField = memo(
    forwardRef<HTMLInputElement, DocumentUploadFieldProps>(
      ({ label, field, currentFile, onFileChange }, ref) => (
        <div className="border-2 border-gray-300 rounded-lg p-4 mb-4">
          <h3 className="font-medium text-gray-800 mb-3">{label} <span className="text-red-500">*</span></h3>
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => {
                if (ref && 'current' in ref) {
                  ref.current?.click();
                }
              }}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded"
            >
              Pilih File
            </button>
            <span className="text-gray-600 flex-1 bg-gray-100 px-4 py-2 rounded">
              {currentFile.fileName || 'Belum ada file yang dipilih'}
            </span>
            <input
              ref={ref}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={e => onFileChange(field, e)}
              className="hidden"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Format: PDF, JPG, PNG (Max. 2MB)
          </p>
        </div>
      )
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
          ref={ijazahRef}
          currentFile={formData.ijazahSD}
          onFileChange={handleFileChange}
        />

        <DocumentUploadField
          label="Fotokopi SKHU / SKL"
          field="skhu"
          ref={skhuRef}
          currentFile={formData.skhu}
          onFileChange={handleFileChange}
        />

        <DocumentUploadField
          label="Fotokopi Akta Kelahiran"
          field="aktaKelahiran"
          ref={aktaRef}
          currentFile={formData.aktaKelahiran}
          onFileChange={handleFileChange}
        />

        <DocumentUploadField
          label="Fotokopi Kartu Keluarga (KK)"
          field="kartuKeluarga"
          ref={kkRef}
          currentFile={formData.kartuKeluarga}
          onFileChange={handleFileChange}
        />

        <DocumentUploadField
          label="Pas Foto 3×4"
          field="pasFoto"
          ref={fotoRef}
          currentFile={formData.pasFoto}
          onFileChange={handleFileChange}
        />

        <DocumentUploadField
          label="Fotokopi KTP Orang Tua/Wali"
          field="ktpOrangTua"
          ref={ktpRef}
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
              className="mt-1 w-5 h-5 text-green-600 border-gray-300 rounded"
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