//src/component/calonsiswa/pages/DataOrangTua.tsx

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
  };

  const handleSubmit = () => {
    setStoredData(formData);
    console.log('Form Data:', formData);
    alert('Data berhasil disimpan sebagai draft!');
  };

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="bg-green-100 rounded-lg p-4 mb-6 flex items-center">
        <Users className="w-6 h-6 text-green-700 mr-3" />
        <h2 className="text-xl font-bold text-green-800">DATA ORANG TUA / WALI</h2>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
        
        {/* DATA AYAH */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">DATA AYAH</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Nama Lengkap */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                1. Nama Lengkap
              </label>
              <input
                type="text"
                value={formData.ayah.namaLengkap}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ayah', 'namaLengkap', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan nama lengkap ayah"
              />
            </div>

            {/* 2. Pekerjaan */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                2. Pekerjaan
              </label>
              <input
                type="text"
                value={formData.ayah.pekerjaan}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ayah', 'pekerjaan', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan pekerjaan"
              />
            </div>

            {/* 3. Pendidikan Terakhir */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                3. Pendidikan Terakhir
              </label>
              <input
                type="text"
                value={formData.ayah.pendidikanTerakhir}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ayah', 'pendidikanTerakhir', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan pendidikan terakhir"
              />
            </div>

            {/* 4. No HP */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                4. No HP
              </label>
              <input
                type="tel"
                value={formData.ayah.noHp}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ayah', 'noHp', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan nomor HP"
              />
            </div>
          </div>

          {/* 5. Alamat Lengkap - Full Width */}
          <div className="mt-6">
            <label className="block text-gray-800 font-medium mb-2">
              5. Alamat Lengkap
            </label>
            <textarea
              value={formData.ayah.alamatLengkap}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => 
                handleInputChange('ayah', 'alamatLengkap', e.target.value)
              }
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan alamat lengkap"
            />
          </div>
        </div>

        {/* DATA IBU */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">DATA IBU</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Nama Lengkap */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                1. Nama Lengkap
              </label>
              <input
                type="text"
                value={formData.ibu.namaLengkap}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ibu', 'namaLengkap', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan nama lengkap ibu"
              />
            </div>

            {/* 2. Pekerjaan */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                2. Pekerjaan
              </label>
              <input
                type="text"
                value={formData.ibu.pekerjaan}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ibu', 'pekerjaan', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan pekerjaan"
              />
            </div>

            {/* 3. Pendidikan Terakhir */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                3. Pendidikan Terakhir
              </label>
              <input
                type="text"
                value={formData.ibu.pendidikanTerakhir}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ibu', 'pendidikanTerakhir', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan pendidikan terakhir"
              />
            </div>

            {/* 4. No HP */}
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                4. No HP
              </label>
              <input
                type="tel"
                value={formData.ibu.noHp}
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                  handleInputChange('ibu', 'noHp', e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                placeholder="Masukkan nomor HP"
              />
            </div>
          </div>

          {/* 5. Alamat Lengkap - Full Width */}
          <div className="mt-6">
            <label className="block text-gray-800 font-medium mb-2">
              5. Alamat Lengkap
            </label>
            <textarea
              value={formData.ibu.alamatLengkap}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => 
                handleInputChange('ibu', 'alamatLengkap', e.target.value)
              }
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan alamat lengkap"
            />
          </div>
        </div>

        {/* DATA WALI */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">DATA WALI</h3>
          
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
                placeholder="Masukkan nama lengkap wali"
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
                placeholder="Masukkan pekerjaan"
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
                placeholder="Masukkan pendidikan terakhir"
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
                placeholder="Masukkan nomor HP"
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
              placeholder="Masukkan alamat lengkap"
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