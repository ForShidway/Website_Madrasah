import Layout from '@/src/components/calonsiswa/layout/Layout';
import DataTambahan from '@/src/components/calonsiswa/pages/DataTambahan';

export default function DataTambahanPage() {
  return (
    <Layout 
      activeMenu="data-tambahan"
      userName="Fajar Shidiq"
      status="pending"
    >
      <DataTambahan />
    </Layout>
  );
}

// ```

// ## ✨ Fitur yang Sudah Dibuat:

// 1. ✅ **5 Input Fields**:
//    - Tinggal Bersama (dropdown)
//    - Jarak Rumah Ke Madrasah (dropdown)
//    - Transportasi Ke Madrasah (dropdown)
//    - Hafalan Al-Quran (text input)
//    - Prestasi yang Pernah Diraih (textarea besar)

// 2. ✅ **Dropdown dengan Icon Chevron**
//    - Custom styling untuk dropdown arrow
//    - Matching dengan design di gambar

// 3. ✅ **Grid Layout**:
//    - 2 kolom untuk field 1-4
//    - Full width untuk Prestasi (textarea)

// 4. ✅ **Opsi Dropdown Lengkap**:
//    - Tinggal Bersama: Orang Tua, Ayah, Ibu, Wali, dll
//    - Jarak: Kurang dari 1km, 1-5km, 5-10km, dll
//    - Transportasi: Jalan Kaki, Sepeda, Motor, dll

// 5. ✅ **Tombol Simpan Draft** kuning di kanan bawah

// 6. ✅ **TypeScript Type Safety**

// ## Akses Halaman:
// ```
// http://localhost:3000/data-tambahan