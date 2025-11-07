'use client';

import { useState, ChangeEvent, useRef, useEffect } from 'react';
import { User, ArrowLeft, Image as ImageIcon, Save, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface FormData {
  namaLengkap: string;
  mataPelajaran: string;
  foto: File | null; // Simpan file asli
}

interface TambahGuruAdminProps {
  editMode?: boolean;
  guruId?: number;
}

const TambahGuruAdmin = ({
  editMode = false,
  guruId,
}: TambahGuruAdminProps) => {
  const router = useRouter();

  const [formData, setFormData] = useState<FormData>({
    namaLengkap: '',
    mataPelajaran: '',
    foto: null,
  });

  const [previewFoto, setPreviewFoto] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const fotoInputRef = useRef<HTMLInputElement>(null);

  // Load data saat edit
  useEffect(() => {
    if (editMode && guruId) {
      fetchGuru();
    }
  }, [editMode, guruId]);

  const fetchGuru = async () => {
    try {
      const response = await fetch(`/api/guru/${guruId}`);
      const data = await response.json();

      if (data.success) {
        setFormData({
          namaLengkap: data.data.namaLengkap,
          mataPelajaran: data.data.mataPelajaran,
          foto: null,
        });
        setPreviewFoto(data.data.foto || '');
      }
    } catch (error) {
      console.error('Error fetching guru:', error);
      alert('Gagal memuat data guru');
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
      const url = editMode && guruId ? `/api/guru/${guruId}` : '/api/guru';
      const method = editMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        body: payload,
        // JANGAN set Content-Type → biarkan browser set otomatis (multipart/form-data)
      });

      const data = await response.json();

      if (data.success) {
        alert(editMode ? 'Guru berhasil diupdate!' : 'Guru berhasil ditambahkan!');
        router.push('/admin/guru');
      } else {
        alert('Gagal: ' + (data.message || 'Terjadi kesalahan'));
      }
    } catch (error) {
      console.error('Error submitting guru:', error);
      alert('Terjadi kesalahan jaringan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleBatal = () => {
    if (confirm('Yakin ingin membatalkan? Data yang diisi akan hilang.')) {
      router.push('/admin/guru');
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={() => router.push('/admin/guru')}
          className="mr-4 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-2">
            <User className="w-8 h-8 text-green-600" />
            <span>{editMode ? 'Edit Guru' : 'Tambah Guru Baru'}</span>
          </h1>
          <p className="text-gray-600 mt-1">
            {editMode ? 'Perbarui informasi guru' : 'Tambahkan guru atau tenaga pengajar baru'}
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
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
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                type="button"
                onClick={() => fotoInputRef.current?.click()}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <ImageIcon className="w-5 h-5" />
                <span>Pilih Foto</span>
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
          </div>

          {/* Action Buttons - Rata Kanan Penuh */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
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
              <span>{editMode ? 'Update Guru' : 'Simpan Guru'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TambahGuruAdmin;