// src/components/pages/DataSiswa.tsx
'use client';

import { useState, useEffect } from 'react';
import { User } from 'lucide-react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage';

interface FormData {
  namaLengkap: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: string;
  nisn: string;
  agama: string;
  alamatLengkap: string;
  desaNagari: string;
  kecamatan: string;
  kabupatenKota: string;
  nomorHpAktif: string;
  asalSekolah: string;
  nomorIjazah: string;
  tahunLulus: string;
  jumlahSaudaraKandung: string;
}

const DataSiswa: React.FC = () => {
  const [storedData, setStoredData, isLoaded] = useLocalStorage<FormData>('dataSiswa', {
    namaLengkap: '',
    jenisKelamin: '',
    tempatLahir: '',
    tanggalLahir: '',
    nisn: '',
    agama: '',
    alamatLengkap: '',
    desaNagari: '',
    kecamatan: '',
    kabupatenKota: '',
    nomorHpAktif: '',
    asalSekolah: '',
    nomorIjazah: '',
    tahunLulus: '',
    jumlahSaudaraKandung: ''
  });
  const [formData, setFormData] = useState<FormData>(storedData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setFormData(storedData);
  }, [isLoaded]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
    if (!formData.namaLengkap.trim()) {
      newErrors['namaLengkap'] = 'Nama lengkap wajib diisi';
    }
    if (!formData.jenisKelamin) {
      newErrors['jenisKelamin'] = 'Jenis kelamin wajib dipilih';
    }
    if (!formData.tempatLahir.trim()) {
      newErrors['tempatLahir'] = 'Tempat lahir wajib diisi';
    }
    if (!formData.tanggalLahir) {
      newErrors['tanggalLahir'] = 'Tanggal lahir wajib diisi';
    }
    if (!formData.agama.trim()) {
      newErrors['agama'] = 'Agama wajib diisi';
    }
    if (!formData.alamatLengkap.trim()) {
      newErrors['alamatLengkap'] = 'Alamat lengkap wajib diisi';
    }
    if (!formData.desaNagari.trim()) {
      newErrors['desaNagari'] = 'Desa/Nagari wajib diisi';
    }
    if (!formData.kecamatan.trim()) {
      newErrors['kecamatan'] = 'Kecamatan wajib diisi';
    }
    if (!formData.kabupatenKota.trim()) {
      newErrors['kabupatenKota'] = 'Kabupaten/Kota wajib diisi';
    }
    if (!formData.nomorHpAktif.trim()) {
      newErrors['nomorHpAktif'] = 'Nomor HP aktif wajib diisi';
    }
    if (!formData.asalSekolah.trim()) {
      newErrors['asalSekolah'] = 'Asal sekolah wajib diisi';
    }
    if (!formData.tahunLulus.trim()) {
      newErrors['tahunLulus'] = 'Tahun lulus wajib diisi';
    }
    
    // Validasi format nomor HP
    if (formData.nomorHpAktif && !/^[0-9+]+$/.test(formData.nomorHpAktif)) {
      newErrors['nomorHpAktif'] = 'Nomor HP hanya boleh mengandung angka dan +';
    }
    
    // Validasi format tahun lulus
    if (formData.tahunLulus && !/^\d{4}$/.test(formData.tahunLulus)) {
      newErrors['tahunLulus'] = 'Format tahun lulus harus 4 digit angka';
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
        <User className="w-6 h-6 text-green-700 mr-3" />
        <h2 className="text-xl font-bold text-green-800">DATA CALON PESERTA DIDIK</h2>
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
          {/* 1. Nama Lengkap */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              1. Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="namaLengkap"
              value={formData.namaLengkap}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['namaLengkap'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan nama lengkap"
            />
            {errors['namaLengkap'] && (
              <p className="text-red-500 text-sm mt-1">{errors['namaLengkap']}</p>
            )}
          </div>

          {/* 2. Jenis Kelamin */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              2. Jenis Kelamin <span className="text-red-500">*</span>
            </label>
            <select
              name="jenisKelamin"
              value={formData.jenisKelamin}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['jenisKelamin'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
            >
              <option value="">Pilih jenis kelamin</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
            {errors['jenisKelamin'] && (
              <p className="text-red-500 text-sm mt-1">{errors['jenisKelamin']}</p>
            )}
          </div>

          {/* 3. Tempat Lahir */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              3. Tempat Lahir <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="tempatLahir"
              value={formData.tempatLahir}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['tempatLahir'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan tempat lahir"
            />
            {errors['tempatLahir'] && (
              <p className="text-red-500 text-sm mt-1">{errors['tempatLahir']}</p>
            )}
          </div>

          {/* 4. Tanggal Lahir */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              4. Tanggal Lahir <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="tanggalLahir"
              value={formData.tanggalLahir}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['tanggalLahir'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
            />
            {errors['tanggalLahir'] && (
              <p className="text-red-500 text-sm mt-1">{errors['tanggalLahir']}</p>
            )}
          </div>

          {/* 5. NISN */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              5. NISN
            </label>
            <input
              type="text"
              name="nisn"
              value={formData.nisn}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan NISN"
            />
          </div>

          {/* 6. Agama */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              6. Agama <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="agama"
              value={formData.agama}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['agama'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan agama"
            />
            {errors['agama'] && (
              <p className="text-red-500 text-sm mt-1">{errors['agama']}</p>
            )}
          </div>
        </div>

        {/* 7. Alamat Lengkap - Full Width */}
        <div className="mt-6">
          <label className="block text-gray-800 font-medium mb-2">
            7. Alamat Lengkap <span className="text-red-500">*</span>
          </label>
          <textarea
            name="alamatLengkap"
            value={formData.alamatLengkap}
            onChange={handleInputChange}
            rows={3}
            className={`w-full px-4 py-3 border-2 ${errors['alamatLengkap'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
            placeholder="Masukkan alamat lengkap"
          />
          {errors['alamatLengkap'] && (
            <p className="text-red-500 text-sm mt-1">{errors['alamatLengkap']}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* 8. Desa/Nagari */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              8. Desa / Nagari <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="desaNagari"
              value={formData.desaNagari}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['desaNagari'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan desa/nagari"
            />
            {errors['desaNagari'] && (
              <p className="text-red-500 text-sm mt-1">{errors['desaNagari']}</p>
            )}
          </div>

          {/* 9. Kecamatan */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              9. Kecamatan <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="kecamatan"
              value={formData.kecamatan}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['kecamatan'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan kecamatan"
            />
            {errors['kecamatan'] && (
              <p className="text-red-500 text-sm mt-1">{errors['kecamatan']}</p>
            )}
          </div>

          {/* 10. Kabupaten/Kota */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              10. Kabupaten / Kota <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="kabupatenKota"
              value={formData.kabupatenKota}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['kabupatenKota'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan kabupaten/kota"
            />
            {errors['kabupatenKota'] && (
              <p className="text-red-500 text-sm mt-1">{errors['kabupatenKota']}</p>
            )}
          </div>

          {/* 11. Nomor HP Aktif */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              11. Nomor HP Aktif <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="nomorHpAktif"
              value={formData.nomorHpAktif}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['nomorHpAktif'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan nomor HP"
            />
            {errors['nomorHpAktif'] && (
              <p className="text-red-500 text-sm mt-1">{errors['nomorHpAktif']}</p>
            )}
          </div>

          {/* 12. Asal Sekolah */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              12. Asal Sekolah (SD/MI) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="asalSekolah"
              value={formData.asalSekolah}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['asalSekolah'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan asal sekolah"
            />
            {errors['asalSekolah'] && (
              <p className="text-red-500 text-sm mt-1">{errors['asalSekolah']}</p>
            )}
          </div>

          {/* 13. Nomor Ijazah */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              13. Nomor Ijazah (SD/MI)
            </label>
            <input
              type="text"
              name="nomorIjazah"
              value={formData.nomorIjazah}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan nomor ijazah"
            />
          </div>

          {/* 14. Tahun Lulus */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              14. Tahun Lulus <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="tahunLulus"
              value={formData.tahunLulus}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border-2 ${errors['tahunLulus'] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-green-500`}
              placeholder="Masukkan tahun lulus"
            />
            {errors['tahunLulus'] && (
              <p className="text-red-500 text-sm mt-1">{errors['tahunLulus']}</p>
            )}
          </div>

          {/* 15. Jumlah Saudara Kandung */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              15. Jumlah Saudara Kandung
            </label>
            <input
              type="number"
              name="jumlahSaudaraKandung"
              value={formData.jumlahSaudaraKandung}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan jumlah saudara"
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

export default DataSiswa;