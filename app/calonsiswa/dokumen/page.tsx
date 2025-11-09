import Layout from '@/src/components/calonsiswa/layout/Layout';
import Dokumen from '@/src/components/calonsiswa/pages/Dokumen';

export default function DokumenPage() {
  return (
    <Layout 
      activeMenu="dokumen"
      userName="Fajar Shidiq"
      status="pending"
    >
      <Dokumen />
    </Layout>
  );
}
// ```

// ## ✨ Fitur yang Sudah Dibuat:

// ### 1. **6 Upload Field Dokumen**:
//    - ✅ Fotokopi Ijazah SD/MI yang dilegalisir
//    - ✅ Fotokopi SKHU / SKL
//    - ✅ Fotokopi Akta Kelahiran
//    - ✅ Fotokopi Kartu Keluarga (KK)
//    - ✅ Pas Foto 3×4
//    - ✅ Fotokopi KTP Orang Tua/Wali

// ### 2. **Validasi File**:
//    - ✅ Validasi ukuran maksimal 2MB
//    - ✅ Validasi format: PDF, JPG, PNG
//    - ✅ Alert error jika tidak sesuai

// ### 3. **UI Components**:
//    - ✅ Button "Pilih File" hijau
//    - ✅ Display nama file yang dipilih
//    - ✅ Box pernyataan dengan border hijau
//    - ✅ Checkbox persetujuan

// ### 4. **2 Action Buttons**:
//    - ✅ **Simpan Draft** (kuning) - simpan progress
//    - ✅ **Kirim Pendaftaran** (hijau) - submit final

// ### 5. **Validasi Submit**:
//    - ✅ Cek semua dokumen sudah diupload
//    - ✅ Cek checkbox pernyataan sudah dicentang
//    - ✅ Alert jika ada yang kurang

// ### 6. **TypeScript Type Safety**:
//    - ✅ Interface untuk file upload
//    - ✅ Type-safe state management

// ## Akses Halaman:
// ```
// http://localhost:3000/dokumen