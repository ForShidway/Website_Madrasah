// src/components/calonsiswa/pages/DataTambahan.tsx
'use client';

import { useState, ChangeEvent, useEffect } from 'react';
import { FileText } from 'lucide-react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage';

interface FormData {
  tinggalBersama: string;
  jarakRumahKeMadrasah: string;
  transportasiKeMadrasah: string;
  hafalanAlQuran: string;
  prestasiYangPernahDiraih: string;
}

const DataTambahan = () => {
  const [storedData, setStoredData, isLoaded] = useLocalStorage<FormData>('dataTambahan', {
    tinggalBersama: '',
    jarakRumahKeMadrasah: '',
    transportasiKeMadrasah: '',
    hafalanAlQuran: '',
    prestasiYangPernahDiraih: ''
  });
  const [formData, setFormData] = useState<FormData>(storedData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setFormData(storedData);
  }, [isLoaded]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updated = {
      ...formData,
      [name]: value
    };
    setFormData(updated);
    setStoredData(updated);
    
    // Clear error for this field if it exists
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    // Validasi field wajib
    if (!formData.tinggalBersama) {
      newErrors['tinggalBersama'] = 'Tinggal bersama wajib dipilih';
    }
    if (!formData.jarakRumahKeMadrasah) {
      newErrors['jarakRumahKeMadrasah'] = 'Jarak rumah ke madrasah wajib dipilih';
    }
    if (!formData.transportasiKeMadrasah) {
      newErrors['transportasiKeMadrasah'] = 'Transportasi ke madrasah wajib dipilih';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      setStoredData(formData);
      console.log('Form Data:', formData);
      alert('Data berhasil disimpan sebagai draft!');
    } else {
      alert('Mohon lengkapi semua field yang wajib diisi!');
    }
  };

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="bg-green-100 rounded-lg p-4 mb-6 flex items-center">
        <FileText className="w-6 h-6 text-green-700 mr-3" />
        <h2 className="text-xl font-bold text-green-800">DATA TAMBAHAN</h2>
      </div>

      {/* Info Section */}
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
        <p className="text-blue-700">
          <span className="font-semibold">Informasi:</span> Semua field dengan tanda <span className="text-red-500">*</span> wajib diisi.
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Tinggal Bersama */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              1. Tinggal Bersama <span className="text-red-500">*</span>
            </label>
            <select
              name="tinggalBersama"
              value={formData.tinggalBersama}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['tinggalBersama'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500 appearance-none bg-white`}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
                backgroundSize: '1.5rem'
              }}
            >
              <option value="">Pilih tinggal bersama</option>
              <option value="Orang Tua">Orang Tua</option>
              <option value="Ayah">Ayah</option>
              <option value="Ibu">Ibu</option>
              <option value="Wali">Wali</option>
              <option value="Kakek/Nenek">Kakek/Nenek</option>
              <option value="Saudara">Saudara</option>
              <option value="Lainnya">Lainnya</option>
            </select>
            {errors['tinggalBersama'] && (
              <p className="text-red-500 text-sm mt-1">{errors['tinggalBersama']}</p>
            )}
          </div>

          {/* 2. Jarak Rumah Ke Madrasah */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              2. Jarak Rumah Ke madrasah <span className="text-red-500">*</span>
            </label>
            <select
              name="jarakRumahKeMadrasah"
              value={formData.jarakRumahKeMadrasah}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['jarakRumahKeMadrasah'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500 appearance-none bg-white`}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
                backgroundSize: '1.5rem'
              }}
            >
              <option value="">Pilih jarak</option>
              <option value="Kurang dari 1 km">Kurang dari 1 km</option>
              <option value="1-5 km">1-5 km</option>
              <option value="5-10 km">5-10 km</option>
              <option value="10-20 km">10-20 km</option>
              <option value="Lebih dari 20 km">Lebih dari 20 km</option>
            </select>
            {errors['jarakRumahKeMadrasah'] && (
              <p className="text-red-500 text-sm mt-1">{errors['jarakRumahKeMadrasah']}</p>
            )}
          </div>

          {/* 3. Transportasi Ke Madrasah */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              3. Transportasi Ke Madrasah <span className="text-red-500">*</span>
            </label>
            <select
              name="transportasiKeMadrasah"
              value={formData.transportasiKeMadrasah}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['transportasiKeMadrasah'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500 appearance-none bg-white`}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
                backgroundSize: '1.5rem'
              }}
            >
              <option value="">Pilih transportasi</option>
              <option value="Jalan Kaki">Jalan Kaki</option>
              <option value="Sepeda">Sepeda</option>
              <option value="Sepeda Motor">Sepeda Motor</option>
              <option value="Mobil Pribadi">Mobil Pribadi</option>
              <option value="Angkutan Umum">Angkutan Umum</option>
              <option value="Antar Jemput">Antar Jemput</option>
              <option value="Lainnya">Lainnya</option>
            </select>
            {errors['transportasiKeMadrasah'] && (
              <p className="text-red-500 text-sm mt-1">{errors['transportasiKeMadrasah']}</p>
            )}
          </div>

          {/* 4. Hafalan Al-Quran (Jika Ada) */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              4. Hafalan Al-Quran (Jika Ada)
            </label>
            <input
              type="text"
              name="hafalanAlQuran"
              value={formData.hafalanAlQuran}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Contoh: Juz 30, Surat Al-Mulk, dll"
            />
          </div>
        </div>

        {/* 5. Prestasi yang Pernah Diraih - Full Width */}
        <div className="mt-6">
          <label className="block text-gray-800 font-medium mb-2">
            5. Prestasi yang Pernah Diraih
          </label>
          <textarea
            name="prestasiYangPernahDiraih"
            value={formData.prestasiYangPernahDiraih}
            onChange={handleInputChange}
            rows={6}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
            placeholder="Tuliskan prestasi yang pernah diraih (akademik maupun non-akademik)"
          />
        </div>

        {/* Submit Button */}
        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-8 py-3 rounded-lg shadow-lg transition-all"
          >
            Simpan Draft
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTambahan;