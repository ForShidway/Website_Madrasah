// src/components/calonsiswa/pages/DataSiswa.tsx
'use client';

import { useState, useEffect } from 'react';
import { User, Lock, CheckCircle, Clock, XCircle } from 'lucide-react';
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
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [statusInfo, setStatusInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkPendaftaranStatus();
  }, []);

  useEffect(() => {
    if (!isReadOnly && isLoaded) {
      setFormData(storedData);
    }
  }, [isLoaded, storedData, isReadOnly]);

  const checkPendaftaranStatus = async () => {
    try {
      const res = await fetch('/api/pendaftaran/status');
      const data = await res.json();

      if (data.success && data.sudahDaftar) {
        setIsReadOnly(true);
        setStatusInfo(data.data);
        setFormData(data.data.dataSiswa);
      }
    } catch (error) {
      console.error('Error checking status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    if (isReadOnly) return;

    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    setStoredData(updated);
    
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
    
    if (!formData.namaLengkap.trim()) newErrors['namaLengkap'] = 'Nama lengkap wajib diisi';
    if (!formData.jenisKelamin) newErrors['jenisKelamin'] = 'Jenis kelamin wajib dipilih';
    if (!formData.tempatLahir.trim()) newErrors['tempatLahir'] = 'Tempat lahir wajib diisi';
    if (!formData.tanggalLahir) newErrors['tanggalLahir'] = 'Tanggal lahir wajib diisi';
    if (!formData.agama.trim()) newErrors['agama'] = 'Agama wajib diisi';
    if (!formData.alamatLengkap.trim()) newErrors['alamatLengkap'] = 'Alamat lengkap wajib diisi';
    if (!formData.desaNagari.trim()) newErrors['desaNagari'] = 'Desa/Nagari wajib diisi';
    if (!formData.kecamatan.trim()) newErrors['kecamatan'] = 'Kecamatan wajib diisi';
    if (!formData.kabupatenKota.trim()) newErrors['kabupatenKota'] = 'Kabupaten/Kota wajib diisi';
    if (!formData.nomorHpAktif.trim()) newErrors['nomorHpAktif'] = 'Nomor HP aktif wajib diisi';
    if (!formData.asalSekolah.trim()) newErrors['asalSekolah'] = 'Asal sekolah wajib diisi';
    if (!formData.tahunLulus.trim()) newErrors['tahunLulus'] = 'Tahun lulus wajib diisi';
    
    if (formData.nomorHpAktif && !/^[0-9+]+$/.test(formData.nomorHpAktif)) {
      newErrors['nomorHpAktif'] = 'Nomor HP hanya boleh mengandung angka dan +';
    }
    
    if (formData.tahunLulus && !/^\d{4}$/.test(formData.tahunLulus)) {
      newErrors['tahunLulus'] = 'Format tahun lulus harus 4 digit angka';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (isReadOnly) {
      alert('Data sudah terkunci. Anda tidak dapat mengubah data pendaftaran.');
      return;
    }

    if (validateForm()) {
      setStoredData(formData);
      alert('Data berhasil disimpan sebagai draft!');
    } else {
      alert('Mohon lengkapi semua field yang wajib diisi!');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
      </div>
    );
  }

  const getStatusProps = (status: string) => {
    switch (status) {
      case 'DITERIMA':
        return {
          bgColor: 'bg-green-50',
          borderColor: 'border-green-600',
          Icon: CheckCircle,
          iconColor: 'text-green-600',
          title: 'Data Pendaftaran Telah Diterima',
          titleColor: 'text-green-800',
          textColor: 'text-green-700',
          statusTextColor: 'text-green-600 font-bold',
        };
      case 'DITOLAK':
        return {
          bgColor: 'bg-red-50',
          borderColor: 'border-red-600',
          Icon: XCircle,
          iconColor: 'text-red-600',
          title: 'Pendaftaran Anda Ditolak',
          titleColor: 'text-red-800',
          textColor: 'text-red-700',
          statusTextColor: 'text-red-600 font-bold',
        };
      default: // PENDING
        return {
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-600',
          Icon: Clock,
          iconColor: 'text-yellow-600',
          title: 'Data Pendaftaran Sedang Diproses',
          titleColor: 'text-yellow-800',
          textColor: 'text-yellow-700',
          statusTextColor: 'text-yellow-600 font-bold',
        };
    }
  };

  const inputClass = (fieldName: string) => 
    `w-full px-4 py-3 border-2 ${
      isReadOnly 
        ? 'border-gray-300 bg-gray-100 cursor-not-allowed text-gray-700' 
        : errors[fieldName] ? 'border-red-500' : 'border-gray-300'
    } rounded-lg focus:outline-none focus:border-green-500`;

  return (
    <div className="w-full">
      {/* Header */}
      <div className={`${isReadOnly ? 'bg-gray-100' : 'bg-green-100'} rounded-lg p-4 mb-6 flex items-center justify-between`}>
        <div className="flex items-center">
          {isReadOnly ? <Lock className="w-6 h-6 text-gray-700 mr-3" /> : <User className="w-6 h-6 text-green-700 mr-3" />}
          <h2 className={`text-xl font-bold ${isReadOnly ? 'text-gray-800' : 'text-green-800'}`}>
            DATA CALON PESERTA DIDIK
          </h2>
        </div>
        {isReadOnly && (
          <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-sm font-semibold text-gray-700">Terkunci</span>
          </div>
        )}
      </div>

      {/* Status Info */}
      {isReadOnly && statusInfo && (() => {
        const statusProps = getStatusProps(statusInfo.status);
        return (
          <div className={`${statusProps.bgColor} border-l-4 ${statusProps.borderColor} p-4 mb-6 rounded-md`}>
            <div className="flex items-start space-x-3">
              <statusProps.Icon className={`w-6 h-6 ${statusProps.iconColor} flex-shrink-0 mt-0.5`} />
              <div>
                <p className={`font-semibold ${statusProps.titleColor} mb-1`}>{statusProps.title}</p>
                <p className={`text-sm ${statusProps.textColor}`}>No. Pendaftaran: <strong>{statusInfo.noPendaftaran}</strong></p>
                <p className={`text-sm ${statusProps.textColor}`}>Status: <strong className={statusProps.statusTextColor}>{statusInfo.status}</strong></p>
                <p className={`text-xs mt-2 italic ${statusProps.textColor}`}>Data di bawah ini bersifat read-only dan tidak dapat diubah.</p>
              </div>
            </div>
          </div>
        );
      })()}

      {!isReadOnly && (
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
          <p className="text-blue-700">
            <span className="font-semibold">Informasi:</span> Semua field dengan tanda <span className="text-red-500">*</span> wajib diisi.
          </p>
        </div>
      )}

      {/* Form */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* 1. Nama Lengkap */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              1. Nama Lengkap {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <input 
              type="text" 
              name="namaLengkap" 
              value={formData.namaLengkap} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('namaLengkap')} 
              placeholder={isReadOnly ? '' : 'Masukkan nama lengkap'} 
            />
            {!isReadOnly && errors['namaLengkap'] && (
              <p className="text-red-500 text-sm mt-1">{errors['namaLengkap']}</p>
            )}
          </div>

          {/* 2. Jenis Kelamin */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              2. Jenis Kelamin {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <select 
              name="jenisKelamin" 
              value={formData.jenisKelamin} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('jenisKelamin')}
            >
              <option value="">Pilih jenis kelamin</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
            {!isReadOnly && errors['jenisKelamin'] && (
              <p className="text-red-500 text-sm mt-1">{errors['jenisKelamin']}</p>
            )}
          </div>

          {/* 3. Tempat Lahir */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              3. Tempat Lahir {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <input 
              type="text" 
              name="tempatLahir" 
              value={formData.tempatLahir} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('tempatLahir')} 
              placeholder={isReadOnly ? '' : 'Masukkan tempat lahir'} 
            />
            {!isReadOnly && errors['tempatLahir'] && (
              <p className="text-red-500 text-sm mt-1">{errors['tempatLahir']}</p>
            )}
          </div>

          {/* 4. Tanggal Lahir */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              4. Tanggal Lahir {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <input 
              type="date" 
              name="tanggalLahir" 
              value={formData.tanggalLahir} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('tanggalLahir')} 
            />
            {!isReadOnly && errors['tanggalLahir'] && (
              <p className="text-red-500 text-sm mt-1">{errors['tanggalLahir']}</p>
            )}
          </div>

          {/* 5. NISN */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">5. NISN</label>
            <input 
              type="text" 
              name="nisn" 
              value={formData.nisn} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('nisn')} 
              placeholder={isReadOnly ? '' : 'Masukkan NISN'} 
            />
          </div>

          {/* 6. Agama */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              6. Agama {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <input 
              type="text" 
              name="agama" 
              value={formData.agama} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('agama')} 
              placeholder={isReadOnly ? '' : 'Masukkan agama'} 
            />
            {!isReadOnly && errors['agama'] && (
              <p className="text-red-500 text-sm mt-1">{errors['agama']}</p>
            )}
          </div>
        </div>

        {/* 7. Alamat Lengkap - Full Width */}
        <div className="mt-6">
          <label className="block text-gray-800 font-medium mb-2">
            7. Alamat Lengkap {!isReadOnly && <span className="text-red-500">*</span>}
          </label>
          <textarea 
            name="alamatLengkap" 
            value={formData.alamatLengkap} 
            onChange={handleInputChange} 
            disabled={isReadOnly}
            rows={3} 
            className={inputClass('alamatLengkap')} 
            placeholder={isReadOnly ? '' : 'Masukkan alamat lengkap'} 
          />
          {!isReadOnly && errors['alamatLengkap'] && (
            <p className="text-red-500 text-sm mt-1">{errors['alamatLengkap']}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          
          {/* 8. Desa/Nagari */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              8. Desa / Nagari {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <input 
              type="text" 
              name="desaNagari" 
              value={formData.desaNagari} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('desaNagari')} 
              placeholder={isReadOnly ? '' : 'Masukkan desa/nagari'} 
            />
            {!isReadOnly && errors['desaNagari'] && (
              <p className="text-red-500 text-sm mt-1">{errors['desaNagari']}</p>
            )}
          </div>

          {/* 9. Kecamatan */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              9. Kecamatan {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <input 
              type="text" 
              name="kecamatan" 
              value={formData.kecamatan} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('kecamatan')} 
              placeholder={isReadOnly ? '' : 'Masukkan kecamatan'} 
            />
            {!isReadOnly && errors['kecamatan'] && (
              <p className="text-red-500 text-sm mt-1">{errors['kecamatan']}</p>
            )}
          </div>

          {/* 10. Kabupaten/Kota */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              10. Kabupaten / Kota {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <input 
              type="text" 
              name="kabupatenKota" 
              value={formData.kabupatenKota} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('kabupatenKota')} 
              placeholder={isReadOnly ? '' : 'Masukkan kabupaten/kota'} 
            />
            {!isReadOnly && errors['kabupatenKota'] && (
              <p className="text-red-500 text-sm mt-1">{errors['kabupatenKota']}</p>
            )}
          </div>

          {/* 11. Nomor HP Aktif */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              11. Nomor HP Aktif {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <input 
              type="tel" 
              name="nomorHpAktif" 
              value={formData.nomorHpAktif} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('nomorHpAktif')} 
              placeholder={isReadOnly ? '' : 'Masukkan nomor HP'} 
            />
            {!isReadOnly && errors['nomorHpAktif'] && (
              <p className="text-red-500 text-sm mt-1">{errors['nomorHpAktif']}</p>
            )}
          </div>

          {/* 12. Asal Sekolah */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              12. Asal Sekolah (SD/MI) {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <input 
              type="text" 
              name="asalSekolah" 
              value={formData.asalSekolah} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('asalSekolah')} 
              placeholder={isReadOnly ? '' : 'Masukkan asal sekolah'} 
            />
            {!isReadOnly && errors['asalSekolah'] && (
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
              disabled={isReadOnly} 
              className={inputClass('nomorIjazah')} 
              placeholder={isReadOnly ? '' : 'Masukkan nomor ijazah'} 
            />
          </div>

          {/* 14. Tahun Lulus */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              14. Tahun Lulus {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <input 
              type="text" 
              name="tahunLulus" 
              value={formData.tahunLulus} 
              onChange={handleInputChange} 
              disabled={isReadOnly} 
              className={inputClass('tahunLulus')} 
              placeholder={isReadOnly ? '' : 'Masukkan tahun lulus'} 
            />
            {!isReadOnly && errors['tahunLulus'] && (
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
              disabled={isReadOnly} 
              className={inputClass('jumlahSaudaraKandung')} 
              placeholder={isReadOnly ? '' : 'Masukkan jumlah saudara'} 
            />
          </div>
        </div>

        {/* Button */}
        {!isReadOnly ? (
          <div className="mt-8 flex justify-end">
            <button 
              type="button" 
              onClick={handleSubmit}
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-8 py-3 rounded-lg shadow-lg transition-all"
            >
              Simpan Draft
            </button>
          </div>
        ) : (
          <div className="mt-8 flex justify-center">
            <div className="bg-gray-100 border-2 border-gray-300 rounded-lg px-6 py-3 flex items-center space-x-2">
              <Lock className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Data Terkunci - Tidak Dapat Diubah</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataSiswa;