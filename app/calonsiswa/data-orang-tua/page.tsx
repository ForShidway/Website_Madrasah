//src/app/calonsiswa/data-orang-tua/page.tsx

import Layout from '@/src/components/calonsiswa/layout/Layout';
import DataOrangTua from '@/src/components/calonsiswa/pages/DataOrangTua';

export default function DataOrangTuaPage() {
  return (
    <Layout 
      activeMenu="data-orang-tua"
      userName="Fajar Shidiq"
      status="pending"
    >
      <DataOrangTua />
    </Layout>
  );
}

// ```

// ## Update Sidebar untuk Navigasi

// Pastikan di `Sidebar.tsx` sudah ada menu "Data Orang Tua" yang ketika diklik akan navigate ke halaman ini.

// ## ✨ Fitur yang Sudah Dibuat:

// 1. ✅ **3 Section Form**: Data Ayah, Data Ibu, Data Wali
// 2. ✅ **15 Input Fields Total** (5 fields x 3 section)
// 3. ✅ **Setiap Section Memiliki**:
//    - Nama Lengkap
//    - Pekerjaan
//    - Pendidikan Terakhir
//    - No HP
//    - Alamat Lengkap (textarea)
// 4. ✅ **Grid Layout 2 Kolom** untuk field 1-4
// 5. ✅ **Full Width** untuk Alamat Lengkap
// 6. ✅ **Tombol Simpan Draft** di kanan bawah
// 7. ✅ **TypeScript Type Safety**
// 8. ✅ **State Management** yang terstruktur

// Sekarang Anda bisa akses halaman ini di:
// ```
// http://localhost:3000/data-orang-tua