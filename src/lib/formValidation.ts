// src/lib/formValidation.ts

// ===== VALIDASI DATA SISWA =====
export const isDataSiswaComplete = (data: any): boolean => {
  if (!data) return false;
  
  const requiredFields = [
    'namaLengkap',
    'jenisKelamin',
    'tempatLahir',
    'tanggalLahir',
    'agama',
    'alamatLengkap',
    'desaNagari',
    'kecamatan',
    'kabupatenKota',
    'nomorHpAktif',
    'asalSekolah',
    'tahunLulus'
  ];

  return requiredFields.every(field => {
    const value = data[field];
    return value && value.toString().trim() !== '';
  });
};

// ===== VALIDASI DATA ORANG TUA =====
export const isDataOrangTuaComplete = (data: any): boolean => {
  if (!data) return false;

  // Cek data ayah (wajib)
  const ayahComplete = 
    data.ayah &&
    data.ayah.namaLengkap?.trim() &&
    data.ayah.pekerjaan?.trim() &&
    data.ayah.pendidikanTerakhir?.trim() &&
    data.ayah.noHp?.trim() &&
    data.ayah.alamatLengkap?.trim();

  // Cek data ibu (wajib)
  const ibuComplete = 
    data.ibu &&
    data.ibu.namaLengkap?.trim() &&
    data.ibu.pekerjaan?.trim() &&
    data.ibu.pendidikanTerakhir?.trim() &&
    data.ibu.noHp?.trim() &&
    data.ibu.alamatLengkap?.trim();

  return !!(ayahComplete && ibuComplete);
};

// ===== VALIDASI DATA TAMBAHAN =====
export const isDataTambahanComplete = (data: any): boolean => {
  if (!data) return false;

  const requiredFields = [
    'tinggalBersama',
    'jarakRumahKeMadrasah',
    'transportasiKeMadrasah'
  ];

  return requiredFields.every(field => {
    const value = data[field];
    return value && value.toString().trim() !== '';
  });
};

// ===== VALIDASI DOKUMEN =====
export const isDokumenComplete = (data: any): boolean => {
  if (!data) return false;

  const requiredDocs = [
    'ijazahSD',
    'skhu',
    'aktaKelahiran',
    'kartuKeluarga',
    'pasFoto',
    'ktpOrangTua'
  ];

  const allDocsUploaded = requiredDocs.every(doc => {
    return data[doc] && data[doc].fileName && data[doc].fileName.trim() !== '';
  });

  const checkboxChecked = data.pernyataanSetuju === true;

  return allDocsUploaded && checkboxChecked;
};

// ===== CEK PROGRESS KESELURUHAN =====
export interface FormProgress {
  dataSiswa: boolean;
  dataOrangTua: boolean;
  dataTambahan: boolean;
  dokumen: boolean;
  sudahDikirim: boolean;
  percentage: number;
}

export const checkFormProgress = (userId: string | null): FormProgress => {
  if (!userId) {
    return {
      dataSiswa: false,
      dataOrangTua: false,
      dataTambahan: false,
      dokumen: false,
      sudahDikirim: false,
      percentage: 0
    };
  }

  // Ambil data dari localStorage
  const getStoredData = (key: string) => {
    if (typeof window === 'undefined') return null;
    try {
      const item = localStorage.getItem(`${key}_user_${userId}`);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  };

  const dataSiswa = getStoredData('dataSiswa');
  const dataOrangTua = getStoredData('dataOrangTua');
  const dataTambahan = getStoredData('dataTambahan');
  const dataDokumen = getStoredData('dataDokumen');

  const progress = {
    dataSiswa: isDataSiswaComplete(dataSiswa),
    dataOrangTua: isDataOrangTuaComplete(dataOrangTua),
    dataTambahan: isDataTambahanComplete(dataTambahan),
    dokumen: isDokumenComplete(dataDokumen),
    sudahDikirim: false, // Will be checked from API
    percentage: 0
  };

  // Hitung persentase
  let completedSteps = 0;
  if (progress.dataSiswa) completedSteps++;
  if (progress.dataOrangTua) completedSteps++;
  if (progress.dataTambahan) completedSteps++;
  if (progress.dokumen) completedSteps++;

  // Jika semua form lengkap tapi belum dikirim = 90%
  // Jika sudah dikirim = 100%
  if (completedSteps === 4) {
    progress.percentage = 90;
  } else {
    progress.percentage = (completedSteps / 4) * 90; // Max 90% sebelum submit
  }

  return progress;
};