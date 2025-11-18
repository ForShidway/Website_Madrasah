// src/components/calonsiswa/pages/Dokumen.tsx
'use client';

import { useState, ChangeEvent, useRef, RefObject, useEffect } from 'react';
import { Upload, FileText, Send } from 'lucide-react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage';
import { useSession } from 'next-auth/react';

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

// Tambahkan interface untuk props DocumentUploadField
interface DocumentUploadFieldProps {
  label: string;
  field: keyof Omit<FormData, 'pernyataanSetuju'>;
  inputRef: RefObject<HTMLInputElement>;
  currentFile: FileUpload;
  onFileChange: (field: keyof Omit<FormData, 'pernyataanSetuju'>, e: ChangeEvent<HTMLInputElement>) => void;
}

const Dokumen = () => {
  const { data: session } = useSession();
  const [storedData, setStoredData, isLoaded] = useLocalStorage<FormData>('dataDokumen', {
    ijazahSD: { file: null, fileName: '' },
    skhu: { file: null, fileName: '' },
    aktaKelahiran: { file: null, fileName: '' },
    kartuKeluarga: { file: null, fileName: '' },
    pasFoto: { file: null, fileName: '' },
    ktpOrangTua: { file: null, fileName: '' },
    pernyataanSetuju: false
  });
  const [formData, setFormData] = useState<FormData>(storedData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormData(storedData);
  }, [isLoaded]);

  // Refs untuk input file
  const ijazahRef = useRef<HTMLInputElement>(null);
  const skhuRef = useRef<HTMLInputElement>(null);
  const aktaRef = useRef<HTMLInputElement>(null);
  const kkRef = useRef<HTMLInputElement>(null);
  const fotoRef = useRef<HTMLInputElement>(null);
  const ktpRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (field: keyof Omit<FormData, 'pernyataanSetuju'>, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validasi ukuran file (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('Ukuran file maksimal 2MB!');
        return;
      }

      // Validasi tipe file
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        alert('Format file harus PDF, JPG, atau PNG!');
        return;
      }

      // Simpan file object di memory, dan fileName di localStorage
      const updated = {
        ...formData,
        [field]: {
          file: file,
          fileName: file.name
        }
      };
      setFormData(updated);

      // Hanya simpan fileName ke localStorage (file object tidak bisa di-serialize)
      const storedUpdate = {
        ...storedData,
        [field]: {
          file: null,
          fileName: file.name
        }
      };
      setStoredData(storedUpdate);
    }
  };

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const updated = {
      ...formData,
      pernyataanSetuju: e.target.checked
    };
    setFormData(updated);
    setStoredData(updated);
  };

  const handleSimpanDraft = () => {
    // Simpan ke localStorage dengan hanya fileName, bukan file object
    const dataToSave = {
      ijazahSD: { file: null, fileName: formData.ijazahSD.fileName },
      skhu: { file: null, fileName: formData.skhu.fileName },
      aktaKelahiran: { file: null, fileName: formData.aktaKelahiran.fileName },
      kartuKeluarga: { file: null, fileName: formData.kartuKeluarga.fileName },
      pasFoto: { file: null, fileName: formData.pasFoto.fileName },
      ktpOrangTua: { file: null, fileName: formData.ktpOrangTua.fileName },
      pernyataanSetuju: formData.pernyataanSetuju
    };
    setStoredData(dataToSave);
    console.log('Simpan Draft:', dataToSave);
    alert('Data dokumen berhasil disimpan sebagai draft!');
  };

  const handleKirimPendaftaran = async () => {
    if (!session) {
      alert('Anda harus login terlebih dahulu!');
      return;
    }

    // 1. Cek apakah semua file SUDAH DIPILIH SEKARANG (di input file)
    const requiredFields = [
      { name: 'Ijazah SD/MI', ref: ijazahRef },
      { name: 'SKHU/SKL', ref: skhuRef },
      { name: 'Akta Kelahiran', ref: aktaRef },
      { name: 'Kartu Keluarga', ref: kkRef },
      { name: 'Pas Foto', ref: fotoRef },
      { name: 'KTP Orang Tua/Wali', ref: ktpRef },
    ];

    const missing: string[] = [];

    requiredFields.forEach(item => {
      const input = item.ref.current;
      if (!input || !input.files || input.files.length === 0) {
        missing.push(item.name);
      }
    });

    if (missing.length > 0) {
      alert(`Mohon upload ulang dokumen berikut sebelum mengirim:\n\n• ${missing.join('\n• ')}\n\nFile tidak disimpan permanen di browser karena alasan keamanan.`);
      return;
    }

    // 2. Cek checkbox
    if (!formData.pernyataanSetuju) {
      alert('Anda harus menyetujui pernyataan terlebih dahulu!');
      return;
    }

    // 3. Cek apakah data dari halaman lain sudah lengkap
    const dataSiswa = localStorage.getItem('dataSiswa');
    const dataOrangTua = localStorage.getItem('dataOrangTua');
    const dataTambahan = localStorage.getItem('dataTambahan');

    if (!dataSiswa || !dataOrangTua || !dataTambahan) {
      alert('Mohon lengkapi semua form pendaftaran terlebih dahulu!');
      return;
    }

    try {
      setIsSubmitting(true);
      
      // 4. Semua lengkap → kirim
      const formDataToSend = new FormData();

      // Tambahkan semua file yang sedang dipilih
      formDataToSend.append('ijazahSD', ijazahRef.current!.files![0]);
      formDataToSend.append('skhu', skhuRef.current!.files![0]);
      formDataToSend.append('aktaKelahiran', aktaRef.current!.files![0]);
      formDataToSend.append('kartuKeluarga', kkRef.current!.files![0]);
      formDataToSend.append('pasFoto', fotoRef.current!.files![0]);
      formDataToSend.append('ktpOrangTua', ktpRef.current!.files![0]);

      // Tambahkan data dari localStorage (halaman 1-3)
      formDataToSend.append('dataSiswa', dataSiswa);
      formDataToSend.append('dataOrangTua', dataOrangTua);
      formDataToSend.append('dataTambahan', dataTambahan);

      // Kirim ke API
      const response = await fetch('/api/calon-siswa/submit', {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success) {
        alert(`Pendaftaran berhasil dikirim! Nomor pendaftaran Anda: ${result.data.noPendaftaran}`);
        
        // Hapus draft setelah berhasil
        localStorage.removeItem('dataSiswa');
        localStorage.removeItem('dataOrangTua');
        localStorage.removeItem('dataTambahan');
        localStorage.removeItem('dataDokumen');
        
        // Redirect ke halaman sukses
        window.location.href = '/pendaftaran/berhasil';
      } else {
        alert(result.message || 'Gagal mengirim pendaftaran');
      }
    } catch (error) {
      console.error('Error submitting pendaftaran:', error);
      alert('Terjadi kesalahan jaringan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Komponen DocumentUploadField
  const DocumentUploadField = ({
    label,
    field,
    inputRef,
    currentFile,
    onFileChange
  }: DocumentUploadFieldProps) => (
    <div className="border-2 border-gray-300 rounded-lg p-4 mb-4">
      <h3 className="font-medium text-gray-800 mb-3">{label}</h3>
      <div className="flex items-center space-x-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded transition-all"
        >
          Pilih File
        </button>
        <span className="text-gray-600 flex-1 bg-gray-100 px-4 py-2 rounded">
          {currentFile.fileName || 'Belum ada file yang dipilih'}
        </span>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => onFileChange(field, e)}
          className="hidden"
        />
      </div>
    </div>
  );

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="bg-green-100 rounded-lg p-4 mb-6 flex items-center">
        <Upload className="w-6 h-6 text-green-700 mr-3" />
        <h2 className="text-xl font-bold text-green-800">DOKUMEN YANG DILAMPIRKAN</h2>
      </div>

      {/* Info Text */}
      <div className="bg-yellow-50 border-l-4 border-yellow-600 p-4 mb-6">
        <p className="text-yellow-800 font-medium">
          File tidak disimpan permanen di browser (keamanan).
          Harap upload ulang semua dokumen di halaman ini sebelum klik <strong>Kirim Pendaftaran</strong>.
        </p>
      </div>

      {/* Form Upload */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        {/* 1. Fotokopi Ijazah SD/MI */}
        <DocumentUploadField
          label="Fotokopi Ijazah SD/MI yang dilegalisir"
          field="ijazahSD"
          inputRef={ijazahRef as RefObject<HTMLInputElement>}
          currentFile={formData.ijazahSD}
          onFileChange={handleFileChange}
        />

        {/* 2. Fotokopi SKHU / SKL */}
        <DocumentUploadField
          label="Fotokopi SKHU / SKL"
          field="skhu"
          inputRef={skhuRef as RefObject<HTMLInputElement>}
          currentFile={formData.skhu}
          onFileChange={handleFileChange}
        />

        {/* 3. Fotokopi Akta Kelahiran */}
        <DocumentUploadField
          label="Fotokopi Akta Kelahiran"
          field="aktaKelahiran"
          inputRef={aktaRef as RefObject<HTMLInputElement>}
          currentFile={formData.aktaKelahiran}
          onFileChange={handleFileChange}
        />

        {/* 4. Fotokopi Kartu Keluarga (KK) */}
        <DocumentUploadField
          label="Fotokopi Kartu Keluarga (KK)"
          field="kartuKeluarga"
          inputRef={kkRef as RefObject<HTMLInputElement>}
          currentFile={formData.kartuKeluarga}
          onFileChange={handleFileChange}
        />

        {/* 5. Pas Foto 3x4 */}
        <DocumentUploadField
          label="Pas Foto 3×4"
          field="pasFoto"
          inputRef={fotoRef as RefObject<HTMLInputElement>}
          currentFile={formData.pasFoto}
          onFileChange={handleFileChange}
        />

        {/* 6. Fotokopi KTP Orang Tua/Wali */}
        <DocumentUploadField
          label="Fotokopi KTP Orang Tua/Wali"
          field="ktpOrangTua"
          inputRef={ktpRef as RefObject<HTMLInputElement>}
          currentFile={formData.ktpOrangTua}
          onFileChange={handleFileChange}
        />

        {/* Pernyataan Section */}
        <div className="mt-8 mb-6">
          <h3 className="text-lg font-bold text-green-800 mb-4">PERNYATAAN</h3>

          {/* Quote Box */}
          <div className="bg-green-50 border-l-4 border-green-600 p-4 mb-4">
            <p className="text-gray-700 italic">
              "Dengan ini kami menyatakan bahwa data yang kami isikan di atas benar adanya,
              dan kami bersedia mematuhi seluruh peraturan yang berlaku di MTsS Koto Laweh
              Puncak Alai."
            </p>
          </div>

          {/* Checkbox */}
          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="pernyataan"
              checked={formData.pernyataanSetuju}
              onChange={handleCheckboxChange}
              className="mt-1 w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
            />
            <label htmlFor="pernyataan" className="text-gray-700 cursor-pointer">
              Saya beserta Orang Tua/Wali menyetujui pernyataan di atas.
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4 mt-8">
          <button
            type="button"
            onClick={handleSimpanDraft}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-8 py-3 rounded-lg shadow-lg transition-all flex items-center space-x-2"
          >
            <FileText className="w-5 h-5" />
            <span>Simpan Draft</span>
          </button>

          <button
            type="button"
            onClick={handleKirimPendaftaran}
            disabled={isSubmitting}
            className="bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-3 rounded-lg shadow-lg transition-all flex items-center space-x-2 disabled:opacity-50"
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