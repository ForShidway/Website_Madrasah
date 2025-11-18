// src/component/calonsiswa/pages/DataOrangTua.tsx
'use client';

import { useState, ChangeEvent, useEffect } from 'react';
import { Users } from 'lucide-react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage';

interface DataAyah {
  namaLengkap: string;
  pekerjaan: string;
  pendidikanTerakhir: string;
  noHp: string;
  alamatLengkap: string;
}

interface DataIbu {
  namaLengkap: string;
  pekerjaan: string;
  pendidikanTerakhir: string;
  noHp: string;
  alamatLengkap: string;
}

interface DataWali {
  namaLengkap: string;
  pekerjaan: string;
  pendidikanTerakhir: string;
  noHp: string;
  alamatLengkap: string;
}

interface FormData {
  ayah: DataAyah;
  ibu: DataIbu;
  wali: DataWali;
}

const DataOrangTua = () => {
  const [storedData, setStoredData, isLoaded] = useLocalStorage<FormData>('dataOrangTua', {
    ayah: {
      namaLengkap: '',
      pekerjaan: '',
      pendidikanTerakhir: '',
      noHp: '',
      alamatLengkap: ''
    },
    ibu: {
      namaLengkap: '',
      pekerjaan: '',
      pendidikanTerakhir: '',
      noHp: '',
      alamatLengkap: ''
    },
    wali: {
      namaLengkap: '',
      pekerjaan: '',
      pendidikanTerakhir: '',
      noHp: '',
      alamatLengkap: ''
    }
  });
  const [formData, setFormData] = useState<FormData>(storedData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setFormData(storedData);
  }, [isLoaded]);

  const handleInputChange = (section: 'ayah' | 'ibu' | 'wali', field: string, value: string) => {
    const updated = {
      ...formData,
      [section]: {
        ...formData[section],
        [field]: value
      }
    };
    setFormData(updated);
    setStoredData(updated);
    
    // Clear error for this field if it exists
    if (errors[`${section}.${field}`]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`${section}.${field}`];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    // Validasi field ayah (wajib)
    if (!formData.ayah.namaLengkap.trim()) {
      newErrors['ayah.namaLengkap'] = 'Nama lengkap ayah wajib diisi';
    }
    if (!formData.ayah.pekerjaan.trim()) {
      newErrors['ayah.pekerjaan'] = 'Pekerjaan ayah wajib diisi';
    }
    if (!formData.ayah.pendidikanTerakhir.trim()) {
      newErrors['ayah.pendidikanTerakhir'] = 'Pendidikan terakhir ayah wajib diisi';
    }
    if (!formData.ayah.noHp.trim()) {
      newErrors['ayah.noHp'] = 'No HP ayah wajib diisi';
    }
    if (!formData.ayah.alamatLengkap.trim()) {
      newErrors['ayah.alamatLengkap'] = 'Alamat lengkap ayah wajib diisi';
    }
    
    // Validasi field ibu (wajib)
    if (!formData.ibu.namaLengkap.trim()) {
      newErrors['ibu.namaLengkap'] = 'Nama lengkap ibu wajib diisi';
    }
    if (!formData.ibu.pekerjaan.trim()) {
      newErrors['ibu.pekerjaan'] = 'Pekerjaan ibu wajib diisi';
    }
    if (!formData.ibu.pendidikanTerakhir.trim()) {
      newErrors['ibu.pendidikanTerakhir'] = 'Pendidikan terakhir ibu wajib diisi';
    }
    if (!formData.ibu.noHp.trim()) {
      newErrors['ibu.noHp'] = 'No HP ibu wajib diisi';
    }
    if (!formData.ibu.alamatLengkap.trim()) {
      newErrors['ibu.alamatLengkap'] = 'Alamat lengkap ibu wajib diisi';
    }
    
    // Validasi field wali (opsional, hanya validasi jika ada input)
    // Tidak ada validasi wajib untuk wali
    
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
        <Users className="w-6 h-6 text-green-700 mr-3" />
        <h2 className="text-xl font-bold text-green-800">DATA ORANG TUA / WALI</h2>
      </div>

      {/* Info Section */}
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
        <p className="text-blue-700">
          <span className="font-semibold">Informasi:</span> Data Ayah dan Ibu wajib diisi. Data Wali bersifat opsional dan dapat dikosongkan jika tidak ada.
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
        
        {/* DATA AYAH */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">DATA AYAH <span className="text-red-500">*</span></h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Nama Lengkap */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                1. Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.ayah.namaLengkap}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ayah', 'namaLengkap', e.target.value)
                }
                className={`w-full px-4 py-3 border-2 ${errors['ayah.namaLengkap'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
                placeholder="Masukkan nama lengkap ayah"
              />
              {errors['ayah.namaLengkap'] && (
                <p className="text-red-500 text-sm mt-1">{errors['ayah.namaLengkap']}</p>
              )}
            </div>

            {/* 2. Pekerjaan */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                2. Pekerjaan <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.ayah.pekerjaan}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ayah', 'pekerjaan', e.target.value)
                }
                className={`w-full px-4 py-3 border-2 ${errors['ayah.pekerjaan'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
                placeholder="Masukkan pekerjaan"
              />
              {errors['ayah.pekerjaan'] && (
                <p className="text-red-500 text-sm mt-1">{errors['ayah.pekerjaan']}</p>
              )}
            </div>

            {/* 3. Pendidikan Terakhir */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                3. Pendidikan Terakhir <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.ayah.pendidikanTerakhir}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ayah', 'pendidikanTerakhir', e.target.value)
                }
                className={`w-full px-4 py-3 border-2 ${errors['ayah.pendidikanTerakhir'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
                placeholder="Masukkan pendidikan terakhir"
              />
              {errors['ayah.pendidikanTerakhir'] && (
                <p className="text-red-500 text-sm mt-1">{errors['ayah.pendidikanTerakhir']}</p>
              )}
            </div>

            {/* 4. No HP */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                4. No HP <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={formData.ayah.noHp}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ayah', 'noHp', e.target.value)
                }
                className={`w-full px-4 py-3 border-2 ${errors['ayah.noHp'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
                placeholder="Masukkan nomor HP"
              />
              {errors['ayah.noHp'] && (
                <p className="text-red-500 text-sm mt-1">{errors['ayah.noHp']}</p>
              )}
            </div>
          </div>

          {/* 5. Alamat Lengkap - Full Width */}
          <div className="mt-6">
            <label className="block text-gray-800 font-medium mb-2">
              5. Alamat Lengkap <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.ayah.alamatLengkap}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => 
                handleInputChange('ayah', 'alamatLengkap', e.target.value)
              }
              rows={3}
              className={`w-full px-4 py-3 border-2 ${errors['ayah.alamatLengkap'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan alamat lengkap"
            />
            {errors['ayah.alamatLengkap'] && (
              <p className="text-red-500 text-sm mt-1">{errors['ayah.alamatLengkap']}</p>
            )}
          </div>
        </div>

        {/* DATA IBU */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">DATA IBU <span className="text-red-500">*</span></h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Nama Lengkap */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                1. Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.ibu.namaLengkap}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ibu', 'namaLengkap', e.target.value)
                }
                className={`w-full px-4 py-3 border-2 ${errors['ibu.namaLengkap'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
                placeholder="Masukkan nama lengkap ibu"
              />
              {errors['ibu.namaLengkap'] && (
                <p className="text-red-500 text-sm mt-1">{errors['ibu.namaLengkap']}</p>
              )}
            </div>

            {/* 2. Pekerjaan */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                2. Pekerjaan <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.ibu.pekerjaan}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ibu', 'pekerjaan', e.target.value)
                }
                className={`w-full px-4 py-3 border-2 ${errors['ibu.pekerjaan'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
                placeholder="Masukkan pekerjaan"
              />
              {errors['ibu.pekerjaan'] && (
                <p className="text-red-500 text-sm mt-1">{errors['ibu.pekerjaan']}</p>
              )}
            </div>

            {/* 3. Pendidikan Terakhir */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                3. Pendidikan Terakhir <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.ibu.pendidikanTerakhir}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ibu', 'pendidikanTerakhir', e.target.value)
                }
                className={`w-full px-4 py-3 border-2 ${errors['ibu.pendidikanTerakhir'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
                placeholder="Masukkan pendidikan terakhir"
              />
              {errors['ibu.pendidikanTerakhir'] && (
                <p className="text-red-500 text-sm mt-1">{errors['ibu.pendidikanTerakhir']}</p>
              )}
            </div>

            {/* 4. No HP */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                4. No HP <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={formData.ibu.noHp}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ibu', 'noHp', e.target.value)
                }
                className={`w-full px-4 py-3 border-2 ${errors['ibu.noHp'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
                placeholder="Masukkan nomor HP"
              />
              {errors['ibu.noHp'] && (
                <p className="text-red-500 text-sm mt-1">{errors['ibu.noHp']}</p>
              )}
            </div>
          </div>

          {/* 5. Alamat Lengkap - Full Width */}
          <div className="mt-6">
            <label className="block text-gray-800 font-medium mb-2">
              5. Alamat Lengkap <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.ibu.alamatLengkap}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => 
                handleInputChange('ibu', 'alamatLengkap', e.target.value)
              }
              rows={3}
              className={`w-full px-4 py-3 border-2 ${errors['ibu.alamatLengkap'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan alamat lengkap"
            />
            {errors['ibu.alamatLengkap'] && (
              <p className="text-red-500 text-sm mt-1">{errors['ibu.alamatLengkap']}</p>
            )}
          </div>
        </div>

        {/* DATA WALI */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">DATA WALI <span className="text-gray-500">(Opsional)</span></h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Nama Lengkap */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                1. Nama Lengkap
              </label>
              <input
                type="text"
                value={formData.wali.namaLengkap}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('wali', 'namaLengkap', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan nama lengkap wali (opsional)"
              />
            </div>

            {/* 2. Pekerjaan */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                2. Pekerjaan
              </label>
              <input
                type="text"
                value={formData.wali.pekerjaan}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('wali', 'pekerjaan', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan pekerjaan (opsional)"
              />
            </div>

            {/* 3. Pendidikan Terakhir */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                3. Pendidikan Terakhir
              </label>
              <input
                type="text"
                value={formData.wali.pendidikanTerakhir}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('wali', 'pendidikanTerakhir', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan pendidikan terakhir (opsional)"
              />
            </div>

            {/* 4. No HP */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                4. No HP
              </label>
              <input
                type="tel"
                value={formData.wali.noHp}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('wali', 'noHp', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan nomor HP (opsional)"
              />
            </div>
          </div>

          {/* 5. Alamat Lengkap - Full Width */}
          <div className="mt-6">
            <label className="block text-gray-800 font-medium mb-2">
              5. Alamat Lengkap
            </label>
            <textarea
              value={formData.wali.alamatLengkap}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => 
                handleInputChange('wali', 'alamatLengkap', e.target.value)
              }
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan alamat lengkap (opsional)"
            />
          </div>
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

export default DataOrangTua;