'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface Berita {
  id: number;
  judul: string;
  isiBerita: string;
  gambar: string;
  dokumenPdf: string;
  tanggal: string;
}

interface BeritaContextType {
  beritas: Berita[];
  tambahBerita: (berita: Omit<Berita, 'id' | 'tanggal'>) => void;
  editBerita: (id: number, berita: Omit<Berita, 'id' | 'tanggal'>) => void;
  hapusBerita: (id: number) => void;
  getBeritaById: (id: number) => Berita | undefined;
}

const BeritaContext = createContext<BeritaContextType | undefined>(undefined);

export const BeritaProvider = ({ children }: { children: ReactNode }) => {
  const [beritas, setBeritas] = useState<Berita[]>([
    // {
    //   id: 1,
    //   judul: 'Penerimaan Siswa Baru Tahun 2024',
    //   isiBerita: 'Pendaftaran siswa baru telah dibuka...',
    //   gambar: '/images/berita1.jpg',
    //   dokumenPdf: '/docs/pengumuman.pdf',
    //   tanggal: '2024-01-15'
    // },
    // {
    //   id: 2,
    //   judul: 'Pelaksanaan Ujian Tengah Semester',
    //   isiBerita: 'Ujian tengah semester akan dilaksanakan...',
    //   gambar: '/images/berita2.jpg',
    //   dokumenPdf: '',
    //   tanggal: '2024-01-10'
    // }
  ]);

  const tambahBerita = (berita: Omit<Berita, 'id' | 'tanggal'>) => {
    const newId = beritas.length > 0 ? Math.max(...beritas.map(b => b.id)) + 1 : 1;
    const newBerita: Berita = {
      ...berita,
      id: newId,
      tanggal: new Date().toISOString().split('T')[0]
    };
    setBeritas(prev => [newBerita, ...prev]);
  };

  const editBerita = (id: number, berita: Omit<Berita, 'id' | 'tanggal'>) => {
    setBeritas(prev => prev.map(b => 
      b.id === id ? { ...b, ...berita } : b
    ));
  };

  const hapusBerita = (id: number) => {
    setBeritas(prev => prev.filter(b => b.id !== id));
  };

  const getBeritaById = (id: number) => {
    return beritas.find(b => b.id === id);
  };

  return (
    <BeritaContext.Provider value={{ 
      beritas, 
      tambahBerita, 
      editBerita, 
      hapusBerita,
      getBeritaById 
    }}>
      {children}
    </BeritaContext.Provider>
  );
};

export const useBerita = () => {
  const context = useContext(BeritaContext);
  if (!context) {
    throw new Error('useBerita must be used within BeritaProvider');
  }
  return context;
};