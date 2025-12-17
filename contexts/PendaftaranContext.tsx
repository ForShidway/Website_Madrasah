//src/contexts/PendaftaranContext.tsx

'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface DataSiswa {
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

interface DataOrangTua {
  ayah: {
    namaLengkap: string;
    pekerjaan: string;
    pendidikanTerakhir: string;
    noHp: string;
    alamatLengkap: string;
  };
  ibu: {
    namaLengkap: string;
    pekerjaan: string;
    pendidikanTerakhir: string;
    noHp: string;
    alamatLengkap: string;
  };
  wali: {
    namaLengkap: string;
    pekerjaan: string;
    pendidikanTerakhir: string;
    noHp: string;
    alamatLengkap: string;
  };
}

interface DataTambahan {
  tinggalBersama: string;
  jarakRumahKeMadrasah: {
    latitude: number;
    longitude: number;
    distance: number;
    address: string;
  } | null;
  transportasiKeMadrasah: string;
  hafalanAlQuran: string;
  prestasiYangPernahDiraih: string;
}

interface Dokumen {
  ijazahSD: string;
  skhu: string;
  aktaKelahiran: string;
  kartuKeluarga: string;
  pasFoto: string;
  ktpOrangTua: string;
}

interface PendaftaranData {
  dataSiswa: DataSiswa;
  dataOrangTua: DataOrangTua;
  dataTambahan: DataTambahan;
  dokumen: Dokumen;
}

interface PendaftaranContextType {
  pendaftaranData: PendaftaranData;
  updateDataSiswa: (data: Partial<DataSiswa>) => void;
  updateDataOrangTua: (data: Partial<DataOrangTua>) => void;
  updateDataTambahan: (data: Partial<DataTambahan>) => void;
  updateDokumen: (data: Partial<Dokumen>) => void;
  submitPendaftaran: () => Promise<{ success: boolean; message: string; noPendaftaran?: string }>;
  saveDraft: () => void;
  loadDraft: () => void;
}

const PendaftaranContext = createContext<PendaftaranContextType | undefined>(undefined);

const initialData: PendaftaranData = {
  dataSiswa: {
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
  },
  dataOrangTua: {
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
  },
  dataTambahan: {
    tinggalBersama: '',
    jarakRumahKeMadrasah: null,
    transportasiKeMadrasah: '',
    hafalanAlQuran: '',
    prestasiYangPernahDiraih: ''
  },
  dokumen: {
    ijazahSD: '',
    skhu: '',
    aktaKelahiran: '',
    kartuKeluarga: '',
    pasFoto: '',
    ktpOrangTua: ''
  }
};

export function PendaftaranProvider({ children }: { children: ReactNode }) {
  const [pendaftaranData, setPendaftaranData] = useState<PendaftaranData>(initialData);

  useEffect(() => {
    loadDraft();
  }, []);

  const updateDataSiswa = (data: Partial<DataSiswa>) => {
    setPendaftaranData(prev => ({
      ...prev,
      dataSiswa: { ...prev.dataSiswa, ...data }
    }));
  };

  const updateDataOrangTua = (data: Partial<DataOrangTua>) => {
    setPendaftaranData(prev => ({
      ...prev,
      dataOrangTua: { ...prev.dataOrangTua, ...data }
    }));
  };

  const updateDataTambahan = (data: Partial<DataTambahan>) => {
    setPendaftaranData(prev => ({
      ...prev,
      dataTambahan: { ...prev.dataTambahan, ...data }
    }));
  };

  const updateDokumen = (data: Partial<Dokumen>) => {
    setPendaftaranData(prev => ({
      ...prev,
      dokumen: { ...prev.dokumen, ...data }
    }));
  };

  const saveDraft = () => {
    localStorage.setItem('pendaftaran_draft', JSON.stringify(pendaftaranData));
  };

  const loadDraft = () => {
    const draft = localStorage.getItem('pendaftaran_draft');
    if (draft) {
      try {
        setPendaftaranData(JSON.parse(draft));
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  };

  const submitPendaftaran = async () => {
    try {
      const response = await fetch('/api/pendaftaran', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pendaftaranData)
      });

      const data = await response.json();

      if (data.success) {
        // Clear draft after successful submission
        localStorage.removeItem('pendaftaran_draft');
        return {
          success: true,
          message: 'Pendaftaran berhasil dikirim!',
          noPendaftaran: data.data.noPendaftaran
        };
      } else {
        return {
          success: false,
          message: data.message || 'Gagal mengirim pendaftaran'
        };
      }
    } catch (error) {
      console.error('Error submitting pendaftaran:', error);
      return {
        success: false,
        message: 'Terjadi kesalahan saat mengirim pendaftaran'
      };
    }
  };

  return (
    <PendaftaranContext.Provider
      value={{
        pendaftaranData,
        updateDataSiswa,
        updateDataOrangTua,
        updateDataTambahan,
        updateDokumen,
        submitPendaftaran,
        saveDraft,
        loadDraft
      }}
    >
      {children}
    </PendaftaranContext.Provider>
  );
}

export function usePendaftaran() {
  const context = useContext(PendaftaranContext);
  if (context === undefined) {
    throw new Error('usePendaftaran must be used within a PendaftaranProvider');
  }
  return context;
}