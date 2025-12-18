// src/components/calonsiswa/pages/DataOrangTua.tsx
'use client';

import { useState, ChangeEvent, useEffect } from 'react';
import { Users, Lock, CheckCircle, Clock, XCircle } from 'lucide-react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage'; // ✅ Auto-detect user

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
    ayah: { namaLengkap: '', pekerjaan: '', pendidikanTerakhir: '', noHp: '', alamatLengkap: '' },
    ibu: { namaLengkap: '', pekerjaan: '', pendidikanTerakhir: '', noHp: '', alamatLengkap: '' },
    wali: { namaLengkap: '', pekerjaan: '', pendidikanTerakhir: '', noHp: '', alamatLengkap: '' }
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

      if (data.success && data.sudahDaftar && data.data.dataOrangTua) {
        setIsReadOnly(true);
        setStatusInfo(data.data);
        setFormData(data.data.dataOrangTua);
      }
    } catch (error) {
      console.error('Error checking status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (section: 'ayah' | 'ibu' | 'wali', field: string, value: string) => {
    if (isReadOnly) return;

    const updated = {
      ...formData,
      [section]: { ...formData[section], [field]: value }
    };
    setFormData(updated);
    setStoredData(updated);
    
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
    
    if (!formData.ayah.namaLengkap.trim()) newErrors['ayah.namaLengkap'] = 'Nama lengkap ayah wajib diisi';
    if (!formData.ayah.pekerjaan.trim()) newErrors['ayah.pekerjaan'] = 'Pekerjaan ayah wajib diisi';
    if (!formData.ayah.pendidikanTerakhir.trim()) newErrors['ayah.pendidikanTerakhir'] = 'Pendidikan terakhir ayah wajib diisi';
    if (!formData.ayah.noHp.trim()) newErrors['ayah.noHp'] = 'No HP ayah wajib diisi';
    if (!formData.ayah.alamatLengkap.trim()) newErrors['ayah.alamatLengkap'] = 'Alamat lengkap ayah wajib diisi';
    
    if (!formData.ibu.namaLengkap.trim()) newErrors['ibu.namaLengkap'] = 'Nama lengkap ibu wajib diisi';
    if (!formData.ibu.pekerjaan.trim()) newErrors['ibu.pekerjaan'] = 'Pekerjaan ibu wajib diisi';
    if (!formData.ibu.pendidikanTerakhir.trim()) newErrors['ibu.pendidikanTerakhir'] = 'Pendidikan terakhir ibu wajib diisi';
    if (!formData.ibu.noHp.trim()) newErrors['ibu.noHp'] = 'No HP ibu wajib diisi';
    if (!formData.ibu.alamatLengkap.trim()) newErrors['ibu.alamatLengkap'] = 'Alamat lengkap ibu wajib diisi';
    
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
          {isReadOnly ? <Lock className="w-6 h-6 text-gray-700 mr-3" /> : <Users className="w-6 h-6 text-green-700 mr-3" />}
          <h2 className={`text-xl font-bold ${isReadOnly ? 'text-gray-800' : 'text-green-800'}`}>
            DATA ORANG TUA / WALI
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
            <span className="font-semibold">Informasi:</span> Data Ayah dan Ibu wajib diisi. Data Wali bersifat opsional.
          </p>
        </div>
      )}

      {/* Form */}
      <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
        
        {/* DATA AYAH */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            DATA AYAH {!isReadOnly && <span className="text-red-500">*</span>}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                1. Nama Lengkap {!isReadOnly && <span className="text-red-500">*</span>}
              </label>
              <input type="text" value={formData.ayah.namaLengkap}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('ayah', 'namaLengkap', e.target.value)}
                disabled={isReadOnly} className={inputClass('ayah.namaLengkap')} 
                placeholder={isReadOnly ? '' : 'Masukkan nama lengkap ayah'} />
              {!isReadOnly && errors['ayah.namaLengkap'] && <p className="text-red-500 text-sm mt-1">{errors['ayah.namaLengkap']}</p>}
            </div>

            <div>
              <label className="block text-gray-800 font-medium mb-2">
                2. Pekerjaan {!isReadOnly && <span className="text-red-500">*</span>}
              </label>
              <input type="text" value={formData.ayah.pekerjaan}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('ayah', 'pekerjaan', e.target.value)}
                disabled={isReadOnly} className={inputClass('ayah.pekerjaan')} 
                placeholder={isReadOnly ? '' : 'Masukkan pekerjaan'} />
              {!isReadOnly && errors['ayah.pekerjaan'] && <p className="text-red-500 text-sm mt-1">{errors['ayah.pekerjaan']}</p>}
            </div>

            <div>
              <label className="block text-gray-800 font-medium mb-2">
                3. Pendidikan Terakhir {!isReadOnly && <span className="text-red-500">*</span>}
              </label>
              <input type="text" value={formData.ayah.pendidikanTerakhir}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('ayah', 'pendidikanTerakhir', e.target.value)}
                disabled={isReadOnly} className={inputClass('ayah.pendidikanTerakhir')} 
                placeholder={isReadOnly ? '' : 'Masukkan pendidikan terakhir'} />
              {!isReadOnly && errors['ayah.pendidikanTerakhir'] && <p className="text-red-500 text-sm mt-1">{errors['ayah.pendidikanTerakhir']}</p>}
            </div>

            <div>
              <label className="block text-gray-800 font-medium mb-2">
                4. No HP {!isReadOnly && <span className="text-red-500">*</span>}
              </label>
              <input type="tel" value={formData.ayah.noHp}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('ayah', 'noHp', e.target.value)}
                disabled={isReadOnly} className={inputClass('ayah.noHp')} 
                placeholder={isReadOnly ? '' : 'Masukkan nomor HP'} />
              {!isReadOnly && errors['ayah.noHp'] && <p className="text-red-500 text-sm mt-1">{errors['ayah.noHp']}</p>}
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-gray-800 font-medium mb-2">
              5. Alamat Lengkap {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <textarea value={formData.ayah.alamatLengkap}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => handleInputChange('ayah', 'alamatLengkap', e.target.value)}
              disabled={isReadOnly} rows={3} className={inputClass('ayah.alamatLengkap')} 
              placeholder={isReadOnly ? '' : 'Masukkan alamat lengkap'} />
            {!isReadOnly && errors['ayah.alamatLengkap'] && <p className="text-red-500 text-sm mt-1">{errors['ayah.alamatLengkap']}</p>}
          </div>
        </div>

        {/* DATA IBU */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            DATA IBU {!isReadOnly && <span className="text-red-500">*</span>}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                1. Nama Lengkap {!isReadOnly && <span className="text-red-500">*</span>}
              </label>
              <input type="text" value={formData.ibu.namaLengkap}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('ibu', 'namaLengkap', e.target.value)}
                disabled={isReadOnly} className={inputClass('ibu.namaLengkap')} 
                placeholder={isReadOnly ? '' : 'Masukkan nama lengkap ibu'} />
              {!isReadOnly && errors['ibu.namaLengkap'] && <p className="text-red-500 text-sm mt-1">{errors['ibu.namaLengkap']}</p>}
            </div>

            <div>
              <label className="block text-gray-800 font-medium mb-2">
                2. Pekerjaan {!isReadOnly && <span className="text-red-500">*</span>}
              </label>
              <input type="text" value={formData.ibu.pekerjaan}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('ibu', 'pekerjaan', e.target.value)}
                disabled={isReadOnly} className={inputClass('ibu.pekerjaan')} 
                placeholder={isReadOnly ? '' : 'Masukkan pekerjaan'} />
              {!isReadOnly && errors['ibu.pekerjaan'] && <p className="text-red-500 text-sm mt-1">{errors['ibu.pekerjaan']}</p>}
            </div>

            <div>
              <label className="block text-gray-800 font-medium mb-2">
                3. Pendidikan Terakhir {!isReadOnly && <span className="text-red-500">*</span>}
              </label>
              <input type="text" value={formData.ibu.pendidikanTerakhir}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('ibu', 'pendidikanTerakhir', e.target.value)}
                disabled={isReadOnly} className={inputClass('ibu.pendidikanTerakhir')} 
                placeholder={isReadOnly ? '' : 'Masukkan pendidikan terakhir'} />
              {!isReadOnly && errors['ibu.pendidikanTerakhir'] && <p className="text-red-500 text-sm mt-1">{errors['ibu.pendidikanTerakhir']}</p>}
            </div>

            <div>
              <label className="block text-gray-800 font-medium mb-2">
                4. No HP {!isReadOnly && <span className="text-red-500">*</span>}
              </label>
              <input type="tel" value={formData.ibu.noHp}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('ibu', 'noHp', e.target.value)}
                disabled={isReadOnly} className={inputClass('ibu.noHp')} 
                placeholder={isReadOnly ? '' : 'Masukkan nomor HP'} />
              {!isReadOnly && errors['ibu.noHp'] && <p className="text-red-500 text-sm mt-1">{errors['ibu.noHp']}</p>}
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-gray-800 font-medium mb-2">
              5. Alamat Lengkap {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <textarea value={formData.ibu.alamatLengkap}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => handleInputChange('ibu', 'alamatLengkap', e.target.value)}
              disabled={isReadOnly} rows={3} className={inputClass('ibu.alamatLengkap')} 
              placeholder={isReadOnly ? '' : 'Masukkan alamat lengkap'} />
            {!isReadOnly && errors['ibu.alamatLengkap'] && <p className="text-red-500 text-sm mt-1">{errors['ibu.alamatLengkap']}</p>}
          </div>
        </div>

        {/* DATA WALI */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            DATA WALI <span className="text-gray-500">(Opsional)</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-800 font-medium mb-2">1. Nama Lengkap</label>
              <input type="text" value={formData.wali.namaLengkap}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('wali', 'namaLengkap', e.target.value)}
                disabled={isReadOnly} className={inputClass('wali.namaLengkap')} 
                placeholder={isReadOnly ? '' : 'Masukkan nama lengkap wali (opsional)'} />
            </div>

            <div>
              <label className="block text-gray-800 font-medium mb-2">2. Pekerjaan</label>
              <input type="text" value={formData.wali.pekerjaan}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('wali', 'pekerjaan', e.target.value)}
                disabled={isReadOnly} className={inputClass('wali.pekerjaan')} 
                placeholder={isReadOnly ? '' : 'Masukkan pekerjaan (opsional)'} />
            </div>

            <div>
              <label className="block text-gray-800 font-medium mb-2">3. Pendidikan Terakhir</label>
              <input type="text" value={formData.wali.pendidikanTerakhir}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('wali', 'pendidikanTerakhir', e.target.value)}
                disabled={isReadOnly} className={inputClass('wali.pendidikanTerakhir')} 
                placeholder={isReadOnly ? '' : 'Masukkan pendidikan terakhir (opsional)'} />
            </div>

            <div>
              <label className="block text-gray-800 font-medium mb-2">4. No HP</label>
              <input type="tel" value={formData.wali.noHp}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('wali', 'noHp', e.target.value)}
                disabled={isReadOnly} className={inputClass('wali.noHp')} 
                placeholder={isReadOnly ? '' : 'Masukkan nomor HP (opsional)'} />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-gray-800 font-medium mb-2">5. Alamat Lengkap</label>
            <textarea value={formData.wali.alamatLengkap}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => handleInputChange('wali', 'alamatLengkap', e.target.value)}
              disabled={isReadOnly} rows={3} className={inputClass('wali.alamatLengkap')} 
              placeholder={isReadOnly ? '' : 'Masukkan alamat lengkap (opsional)'} />
          </div>
        </div>

        {/* Button */}
        {!isReadOnly ? (
          <div className="mt-8 flex justify-end">
            <button type="button" onClick={handleSubmit}
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-8 py-3 rounded-lg shadow-lg transition-all">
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

export default DataOrangTua;