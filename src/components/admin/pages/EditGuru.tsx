'use client';

import { useState, ChangeEvent, useRef, useEffect } from 'react';
import { User, ArrowLeft, Image, Save, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface FormData {
  namaLengkap: string;
  mataPelajaran: string;
  foto: File | null;
}

interface EditGuruProps {
  guruId: number;
  editMode?: boolean;
}

const EditGuru = ({ guruId, editMode = true }: EditGuruProps) => {
  const router = useRouter();
  
  const [formData, setFormData] = useState<FormData>({
    namaLengkap: '',
    mataPelajaran: '',
    foto: null,
  });

  const [previewFoto, setPreviewFoto] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const fotoInputRef = useRef<HTMLInputElement>(null);

  // Load data guru saat komponen dimount
  useEffect(() => {
    if (guruId) {
      fetchGuru();
    }
  }, [guruId]);

  const fetchGuru = async () => {
    setLoadingData(true);
    try {
      console.log('Fetching guru with ID:', guruId); // Debug log
      
      const response = await fetch(`/api/guru/${guruId}`);
      const data = await response.json();

      console.log('Response data:', data); // Debug log

      if (data.success) {
        setFormData({
          namaLengkap: data.data.namaLengkap,
          mataPelajaran: data.data.mataPelajaran,
          foto: null,
        });
        setPreviewFoto(data.data.foto || '');
      } else {
        alert('Gagal memuat data guru: ' + (data.message || 'Terjadi kesalahan'));
      }
    } catch (error) {
      console.error('Error fetching guru:', error);
      alert('Gagal memuat data guru');
    } finally {
      setLoadingData(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran foto maksimal 2MB!');
      return;
    }

    setFormData((prev) => ({ ...prev, foto: file }));

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewFoto(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (!formData.namaLengkap.trim() || !formData.mataPelajaran.trim()) {
      alert('Nama dan mata pelajaran harus diisi!');
      return;
    }

    setLoading(true);

    const payload = new FormData();
    payload.append('namaLengkap', formData.namaLengkap);
    payload.append('mataPelajaran', formData.mataPelajaran);
    if (formData.foto) {
      payload.append('foto', formData.foto);
    }

    try {
      const response = await fetch(`/api/guru/${guruId}`, {
        method: 'PUT',
        body: payload,
      });

      const data = await response.json();

      if (data.success) {
        alert('Guru berhasil diupdate!');
        router.push('/admin/guru');
      } else {
        alert('Gagal: ' + (data.message || 'Terjadi kesalahan'));
      }
    } catch (error) {
      console.error('Error updating guru:', error);
      alert('Terjadi kesalahan jaringan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleBatal = () => {
    if (confirm('Yakin ingin membatalkan? Perubahan yang dilakukan akan hilang.')) {
      router.push('/admin/guru');
    }
  };

  if (loadingData) {
    return (
      <div className="w-full flex items-center justify-center" style={{ minHeight: '400px' }}>
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-green-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Memuat data guru...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={handleBatal}
          className="mr-4 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-2">
            <User className="w-8 h-8 text-green-600" />
            <span>Edit Guru</span>
          </h1>
          <p className="text-gray-600 mt-1">
            Perbarui informasi guru atau tenaga pengajar
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
        <div className="space-y-6">
          {/* Nama Lengkap */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="namaLengkap"
              value={formData.namaLengkap}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition-colors"
              placeholder="Masukkan nama lengkap guru"
            />
          </div>

          {/* Mata Pelajaran */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Mata Pelajaran / Jabatan <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="mataPelajaran"
              value={formData.mataPelajaran}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition-colors"
              placeholder="Contoh: Guru Matematika, Kepala Sekolah"
            />
          </div>

          {/* Upload Foto */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Foto Guru
            </label>
            <div className="flex items-center space-x-4">
              <button
                type="button"
                onClick={() => fotoInputRef.current?.click()}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <Image className="w-5 h-5" />
                <span>Ubah Foto</span>
              </button>
              <input
                ref={fotoInputRef}
                type="file"
                accept="image/*"
                onChange={handleFotoChange}
                className="hidden"
              />
              {previewFoto && (
                <div className="relative">
                  <img
                    src={previewFoto}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-full border-4 border-gray-300 shadow-sm"
                  />
                </div>
              )}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Format: JPG, PNG (Max: 2MB) - Gunakan foto persegi untuk hasil terbaik
            </p>
            {!formData.foto && previewFoto && (
              <p className="text-sm text-blue-600 mt-1">
                Foto saat ini akan dipertahankan jika tidak diubah
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-6 border-t">
            <button
              onClick={handleBatal}
              disabled={loading}
              className="px-6 py-3 border-2 border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-100 transition-all disabled:opacity-50"
            >
              Batal
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg flex items-center space-x-2 transition-all disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Save className="w-5 h-5" />
              )}
              <span>Update Guru</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditGuru;