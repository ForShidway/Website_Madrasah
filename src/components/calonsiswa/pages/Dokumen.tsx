//src/components/calonsiswa/pages/Dokumen.tsx
'use client';

import { useState, ChangeEvent, useRef, RefObject, useEffect } from 'react';
import { Upload, FileText, Send } from 'lucide-react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage';

interface FileUpload {
  file: File | null;  // Simpan File object di memory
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
  inputRef: RefObject<HTMLInputElement>;
  currentFile: FileUpload;
  onFileChange: (field: keyof Omit<FormData, 'pernyataanSetuju'>, e: ChangeEvent<HTMLInputElement>) => void;
}

const Dokumen = () => {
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

  useEffect(() => {
    if (isLoaded) {
      setFormData(storedData);
    }
  }, [isLoaded, storedData]);

  // Refs untuk input file
  const ijazahRef = useRef<HTMLInputElement>(null);
  const skhuRef = useRef<HTMLInputElement>(null);
  const aktaRef = useRef<HTMLInputElement>(null);
  const kkRef = useRef<HTMLInputElement>(null);
  const fotoRef = useRef<HTMLInputElement>(null);
  const ktpRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (
    field: keyof Omit<FormData, 'pernyataanSetuju'>, 
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validasi ukuran file (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran file maksimal 2MB!');
      e.target.value = '';
      return;
    }

    // Validasi tipe file
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
      alert('Format file harus PDF, JPG, atau PNG!');
      e.target.value = '';
      return;
    }

    // Simpan file object ke state (PENTING!)
    const updated = {
      ...formData,
      [field]: {
        file: file,        // ← File object disimpan di memory
        fileName: file.name
      }
    };
    setFormData(updated);

    // Simpan ke localStorage (hanya fileName)
    const storedUpdate = {
      ...storedData,
      [field]: {
        file: null,
        fileName: file.name
      }
    };
    setStoredData(storedUpdate);

    console.log(`✅ File uploaded: ${field} = ${file.name}`);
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
    // Simpan ke localStorage (hanya fileName, bukan file object)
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
    console.log('Draft saved:', dataToSave);
    alert('Data dokumen berhasil disimpan sebagai draft!');
  };

  const handleKirimPendaftaran = () => {
    // Cek dari STATE formData (bukan dari ref!)
    const requiredFields = [
      { name: 'Ijazah SD/MI', field: 'ijazahSD' },
      { name: 'SKHU/SKL', field: 'skhu' },
      { name: 'Akta Kelahiran', field: 'aktaKelahiran' },
      { name: 'Kartu Keluarga', field: 'kartuKeluarga' },
      { name: 'Pas Foto', field: 'pasFoto' },
      { name: 'KTP Orang Tua/Wali', field: 'ktpOrangTua' },
    ];

    const missing: string[] = [];

    requiredFields.forEach(item => {
      const fileData = formData[item.field as keyof Omit<FormData, 'pernyataanSetuju'>] as FileUpload;
      if (!fileData.file) {
        missing.push(item.name);
      }
    });

    if (missing.length > 0) {
      alert(
        `Mohon upload dokumen berikut:\n\n• ${missing.join('\n• ')}\n\nKlik "Pilih File" untuk setiap dokumen yang masih kosong.`
      );
      return;
    }

    // Cek checkbox
    if (!formData.pernyataanSetuju) {
      alert('Anda harus menyetujui pernyataan terlebih dahulu!');
      return;
    }

    // Semua lengkap → kirim
    const formDataToSend = new FormData();
    
    // Ambil file dari STATE (bukan dari ref!)
    formDataToSend.append('fotoIjazah', formData.ijazahSD.file!);
    formDataToSend.append('fotoSKHU', formData.skhu.file!);
    formDataToSend.append('fotoAktaKelahiran', formData.aktaKelahiran.file!);
    formDataToSend.append('fotoKartuKeluarga', formData.kartuKeluarga.file!);
    formDataToSend.append('pasFoto', formData.pasFoto.file!);
    formDataToSend.append('fotoKTPOrangTua', formData.ktpOrangTua.file!);
    formDataToSend.append('pernyataanSetuju', formData.pernyataanSetuju ? 'true' : 'false');

    // Tambahkan data dari halaman sebelumnya
    const dataSiswa = localStorage.getItem('dataSiswa');
    const dataOrangTua = localStorage.getItem('dataOrangTua');
    const dataTambahan = localStorage.getItem('dataTambahan');

    if (dataSiswa) {
      const siswa = JSON.parse(dataSiswa);
      Object.keys(siswa).forEach(key => {
        formDataToSend.append(key, siswa[key]);
      });
    }

    if (dataOrangTua) {
      const orangTua = JSON.parse(dataOrangTua);
      // Flatten struktur nested
      if (orangTua.ayah) {
        formDataToSend.append('namaAyah', orangTua.ayah.namaLengkap || '');
        formDataToSend.append('pekerjaanAyah', orangTua.ayah.pekerjaan || '');
        formDataToSend.append('pendidikanAyah', orangTua.ayah.pendidikanTerakhir || '');
        formDataToSend.append('noHpAyah', orangTua.ayah.noHp || '');
        formDataToSend.append('alamatAyah', orangTua.ayah.alamatLengkap || '');
      }
      if (orangTua.ibu) {
        formDataToSend.append('namaIbu', orangTua.ibu.namaLengkap || '');
        formDataToSend.append('pekerjaanIbu', orangTua.ibu.pekerjaan || '');
        formDataToSend.append('pendidikanIbu', orangTua.ibu.pendidikanTerakhir || '');
        formDataToSend.append('noHpIbu', orangTua.ibu.noHp || '');
        formDataToSend.append('alamatIbu', orangTua.ibu.alamatLengkap || '');
      }
      if (orangTua.wali) {
        formDataToSend.append('namaWali', orangTua.wali.namaLengkap || '');
        formDataToSend.append('pekerjaanWali', orangTua.wali.pekerjaan || '');
        formDataToSend.append('pendidikanWali', orangTua.wali.pendidikanTerakhir || '');
        formDataToSend.append('noHpWali', orangTua.wali.noHp || '');
        formDataToSend.append('alamatWali', orangTua.wali.alamatLengkap || '');
      }
    }

    if (dataTambahan) {
      const tambahan = JSON.parse(dataTambahan);
      Object.keys(tambahan).forEach(key => {
        formDataToSend.append(key, tambahan[key]);
      });
    }

    console.log('Sending FormData...');

    // Kirim ke API
    fetch('/api/pendaftaran/submit', {
      method: 'POST',
      body: formDataToSend,
    })
      .then(r => r.json())
      .then(res => {
        if (res.success) {
          alert(`Pendaftaran berhasil dikirim!\n\nNomor Pendaftaran: ${res.data.noPendaftaran}\n\nTerima kasih.`);
          // Hapus semua draft
          localStorage.removeItem('dataSiswa');
          localStorage.removeItem('dataOrangTua');
          localStorage.removeItem('dataTambahan');
          localStorage.removeItem('dataDokumen');
          // Redirect
          // window.location.href = '/calonsiswa/dashboard';
        } else {
          alert(res.message || 'Gagal mengirim pendaftaran');
        }
      })
      .catch(err => {
        console.error('Error:', err);
        alert('Terjadi kesalahan jaringan');
      });
  };

  // Debug function (hapus setelah selesai testing)
  const handleDebugFiles = () => {
    console.log('=== DEBUG FILES ===');
    console.log('Ijazah:', formData.ijazahSD.file?.name || 'KOSONG');
    console.log('SKHU:', formData.skhu.file?.name || 'KOSONG');
    console.log('Akta:', formData.aktaKelahiran.file?.name || 'KOSONG');
    console.log('KK:', formData.kartuKeluarga.file?.name || 'KOSONG');
    console.log('Foto:', formData.pasFoto.file?.name || 'KOSONG');
    console.log('KTP:', formData.ktpOrangTua.file?.name || 'KOSONG');
    console.log('Checkbox:', formData.pernyataanSetuju);
    
    alert('Cek console (F12) untuk detail files');
  };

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
        <span className={`text-gray-600 flex-1 px-4 py-2 rounded ${currentFile.fileName ? 'bg-green-100' : 'bg-gray-100'}`}>
          {currentFile.fileName || 'Belum ada file yang dipilih'}
        </span>
        {currentFile.file && (
          <span className="text-green-600 font-semibold">✓</span>
        )}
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
      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6 rounded">
        <p className="text-blue-800 font-medium">
          ℹ️ Catatan: File disimpan sementara di memori browser saat Anda upload.
        </p>
        <p className="text-blue-700 text-sm mt-1">
          Jika Anda refresh halaman, harap upload ulang semua dokumen sebelum klik <strong>Kirim Pendaftaran</strong>.
        </p>
      </div>

      {/* Form Upload */}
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

        {/* Pernyataan Section */}
        <div className="mt-8 mb-6">
          <h3 className="text-lg font-bold text-green-800 mb-4">PERNYATAAN</h3>

          <div className="bg-green-50 border-l-4 border-green-600 p-4 mb-4">
            <p className="text-gray-700 italic">
              "Dengan ini kami menyatakan bahwa data yang kami isikan di atas benar adanya,
              dan kami bersedia mematuhi seluruh peraturan yang berlaku di MTsS Koto Laweh
              Puncak Alai."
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
              Saya beserta Orang Tua/Wali menyetujui pernyataan di atas.
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4 mt-8">
          {/* Debug Button (hapus di production) */}
          <button
            type="button"
            onClick={handleDebugFiles}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-6 py-3 rounded-lg transition-all"
          >
            🔍 Debug
          </button>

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
            className="bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-3 rounded-lg shadow-lg transition-all flex items-center space-x-2"
          >
            <Send className="w-5 h-5" />
            <span>Kirim Pendaftaran</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dokumen;