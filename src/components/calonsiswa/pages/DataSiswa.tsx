//src/components/pages/DataSiswa.tsx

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
        <User className="w-6 h-6 text-green-700 mr-3" />
        <h2 className="text-xl font-bold text-green-800">DATA CALON PESERTA DIDIK</h2>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Nama Lengkap */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              1. Nama Lengkap
            </label>
            <input
              type="text"
              name="namaLengkap"
              value={formData.namaLengkap}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan nama lengkap"
            />
          </div>

          {/* 2. Jenis Kelamin */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              2. Jenis Kelamin
            </label>
            <select
              name="jenisKelamin"
              value={formData.jenisKelamin}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
            >
              <option value="">Pilih jenis kelamin</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>

          {/* 3. Tempat Lahir */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              3. Tempat Lahir
            </label>
            <input
              type="text"
              name="tempatLahir"
              value={formData.tempatLahir}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan tempat lahir"
            />
          </div>

          {/* 4. Tanggal Lahir */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              4. Tanggal Lahir
            </label>
            <input
              type="date"
              name="tanggalLahir"
              value={formData.tanggalLahir}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
            />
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
              6. Agama
            </label>
            <input
              type="text"
              name="agama"
              value={formData.agama}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan agama"
            />
          </div>
        </div>

        {/* 7. Alamat Lengkap - Full Width */}
        <div className="mt-6">
          <label className="block text-gray-800 font-medium mb-2">
            7. Alamat Lengkap
          </label>
          <textarea
            name="alamatLengkap"
            value={formData.alamatLengkap}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
            placeholder="Masukkan alamat lengkap"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* 8. Desa/Nagari */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              8. Desa / Nagari
            </label>
            <input
              type="text"
              name="desaNagari"
              value={formData.desaNagari}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan desa/nagari"
            />
          </div>

          {/* 9. Kecamatan */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              9. Kecamatan
            </label>
            <input
              type="text"
              name="kecamatan"
              value={formData.kecamatan}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan kecamatan"
            />
          </div>

          {/* 10. Kabupaten/Kota */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              10. Kabupaten / Kota
            </label>
            <input
              type="text"
              name="kabupatenKota"
              value={formData.kabupatenKota}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan kabupaten/kota"
            />
          </div>

          {/* 11. Nomor HP Aktif */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              11. Nomor HP Aktif
            </label>
            <input
              type="tel"
              name="nomorHpAktif"
              value={formData.nomorHpAktif}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan nomor HP"
            />
          </div>

          {/* 12. Asal Sekolah */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              12. Asal Sekolah (SD/MI)
            </label>
            <input
              type="text"
              name="asalSekolah"
              value={formData.asalSekolah}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan asal sekolah"
            />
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
              14. Tahun Lulus
            </label>
            <input
              type="text"
              name="tahunLulus"
              value={formData.tahunLulus}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Masukkan tahun lulus"
            />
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