// src/components/calonsiswa/pages/DataTambahan.tsx
'use client';

import { useState, ChangeEvent, useEffect } from 'react';
import { FileText, Lock, CheckCircle, MapPin, Clock, XCircle } from 'lucide-react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage'; // ✅ Auto-detect user
import MapPickerWrapper from '@/src/components/calonsiswa/MapPickerWrapper';

interface MapLocation {
  latitude: number;
  longitude: number;
  distance: number;
  address: string;
}

interface FormData {
  tinggalBersama: string;
  jarakRumahKeMadrasah: MapLocation | null;
  transportasiKeMadrasah: string;
  hafalanAlQuran: string;
  prestasiYangPernahDiraih: string;
}

const DataTambahan = () => {
  const [storedData, setStoredData, isLoaded] = useLocalStorage<FormData>('dataTambahan', {
    tinggalBersama: '',
    jarakRumahKeMadrasah: null,
    transportasiKeMadrasah: '',
    hafalanAlQuran: '',
    prestasiYangPernahDiraih: ''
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

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    if (isLoaded && storedData) {
      // This effect cleans up old data where jarakRumahKeMadrasah might have been a string.
      // We cast to 'any' to safely inspect the property without TypeScript errors.
      const value = (storedData as any).jarakRumahKeMadrasah;

      if (typeof value === 'string') {
        console.warn("Cleaning up deprecated string value for jarakRumahKeMadrasah.");
        const cleanedData = { ...storedData, jarakRumahKeMadrasah: null };
        setStoredData(cleanedData);
        setFormData(cleanedData);
      }
    }
  }, [isLoaded, storedData, setStoredData]);

  const checkPendaftaranStatus = async () => {
    try {
      const res = await fetch('/api/pendaftaran/status');
      const data = await res.json();

      if (data.success && data.sudahDaftar && data.data.dataTambahan) {
        setIsReadOnly(true);
        setStatusInfo(data.data);
        setFormData(data.data.dataTambahan);
      }
    } catch (error) {
      console.error('Error checking status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
    
    if (!formData.tinggalBersama) {
      newErrors['tinggalBersama'] = 'Tinggal bersama wajib dipilih';
    }
    if (!formData.jarakRumahKeMadrasah) {
      newErrors['jarakRumahKeMadrasah'] = 'Lokasi rumah wajib dipilih di peta';
    }
    if (!formData.transportasiKeMadrasah) {
      newErrors['transportasiKeMadrasah'] = 'Transportasi ke madrasah wajib dipilih';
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

  const selectClass = (fieldName: string) =>
    `${inputClass(fieldName)} appearance-none bg-white`;

  return (
    <div className="w-full">
      {/* Header */}
      <div className={`${isReadOnly ? 'bg-gray-100' : 'bg-green-100'} rounded-lg p-4 mb-6 flex items-center justify-between`}>
        <div className="flex items-center">
          {isReadOnly ? <Lock className="w-6 h-6 text-gray-700 mr-3" /> : <FileText className="w-6 h-6 text-green-700 mr-3" />}
          <h2 className={`text-xl font-bold ${isReadOnly ? 'text-gray-800' : 'text-green-800'}`}>
            DATA TAMBAHAN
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
          {/* 1. Tinggal Bersama */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              1. Tinggal Bersama {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <select
              name="tinggalBersama"
              value={formData.tinggalBersama}
              onChange={handleInputChange}
              disabled={isReadOnly}
              className={selectClass('tinggalBersama')}
              style={{
                backgroundImage: isReadOnly ? 'none' : `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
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
            {!isReadOnly && errors['tinggalBersama'] && (
              <p className="text-red-500 text-sm mt-1">{errors['tinggalBersama']}</p>
            )}
          </div>

          {/* 2. Jarak Rumah Ke Madrasah - Map Picker */}
          <div className="md:col-span-2">
            <label className="block text-gray-800 font-medium mb-2 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-green-600" />
              2. Lokasi Rumah (Peta) {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-300">
              {isReadOnly ? (
                <div className="space-y-3">
                  <div className="p-4 bg-white rounded-lg border border-gray-300">
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">📍 Lokasi:</span> {formData.jarakRumahKeMadrasah?.address}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      <span className="font-semibold">📏 Jarak ke Sekolah:</span> <span className="font-bold text-green-600">{formData.jarakRumahKeMadrasah?.distance} km</span>
                    </p>
                  </div>
                  <p className="text-xs text-gray-500 italic">Peta tidak dapat ditampilkan dalam mode read-only</p>
                </div>
              ) : (
                <MapPickerWrapper
                  value={formData.jarakRumahKeMadrasah}
                  onChange={(location) => {
                    const updated = { ...formData, jarakRumahKeMadrasah: location };
                    setFormData(updated);
                    setStoredData(updated);
                    if (errors['jarakRumahKeMadrasah']) {
                      setErrors(prev => {
                        const newErrors = { ...prev };
                        delete newErrors['jarakRumahKeMadrasah'];
                        return newErrors;
                      });
                    }
                  }}
                  disabled={isReadOnly}
                />
              )}
            </div>
            {!isReadOnly && errors['jarakRumahKeMadrasah'] && (
              <p className="text-red-500 text-sm mt-1">{errors['jarakRumahKeMadrasah']}</p>
            )}
          </div>

          {/* 3. Transportasi Ke Madrasah */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              3. Transportasi Ke Madrasah {!isReadOnly && <span className="text-red-500">*</span>}
            </label>
            <select
              name="transportasiKeMadrasah"
              value={formData.transportasiKeMadrasah}
              onChange={handleInputChange}
              disabled={isReadOnly}
              className={selectClass('transportasiKeMadrasah')}
              style={{
                backgroundImage: isReadOnly ? 'none' : `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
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
            {!isReadOnly && errors['transportasiKeMadrasah'] && (
              <p className="text-red-500 text-sm mt-1">{errors['transportasiKeMadrasah']}</p>
            )}
          </div>

          {/* 4. Hafalan Al-Quran */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">
              4. Hafalan Al-Quran (Jika Ada)
            </label>
            <input
              type="text"
              name="hafalanAlQuran"
              value={formData.hafalanAlQuran}
              onChange={handleInputChange}
              disabled={isReadOnly}
              className={inputClass('hafalanAlQuran')}
              placeholder={isReadOnly ? '' : 'Contoh: Juz 30, Surat Al-Mulk, dll'}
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
            disabled={isReadOnly}
            rows={6}
            className={inputClass('prestasiYangPernahDiraih')}
            placeholder={isReadOnly ? '' : 'Tuliskan prestasi yang pernah diraih (akademik maupun non-akademik)'}
          />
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

export default DataTambahan;