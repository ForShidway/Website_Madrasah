import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import BeritaAdmin from '@/src/components/admin/pages/BeritaAdmin';

export default function BeritaAdminPage() {
  return (
    <AdminLayout 
      activeMenu="berita"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <BeritaAdmin />
    </AdminLayout>
  );
}
// ```

// ## ✨ Fitur yang Sudah Dibuat:

// ### 1. **Tabel Berita**
// - ✅ Kolom: ID, Gambar, Judul, Tanggal, Aksi
// - ✅ Tombol Edit (biru) dan Hapus (merah)
// - ✅ Hover effect pada row
// - ✅ Preview gambar thumbnail

// ### 2. **Tombol Tambah Berita**
// - ✅ Posisi di kanan atas
// - ✅ Warna hijau dengan icon Plus

// ### 3. **Modal Form Berita**
// - ✅ Input Judul
// - ✅ **Rich Text Editor** dengan toolbar:
//   - Bold, Italic, Underline
//   - Align Left, Center, Right
//   - Bullet List, Numbered List
//   - Font Size selector
// - ✅ Upload Gambar (preview thumbnail)
// - ✅ Upload Dokumen PDF (tampil nama file)

// ### 4. **Validasi**
// - ✅ Ukuran gambar max 2MB
// - ✅ Ukuran PDF max 5MB
// - ✅ Format PDF only
// - ✅ Judul dan isi berita wajib diisi

// ### 5. **CRUD Operations**
// - ✅ Create (Tambah berita baru)
// - ✅ Read (Tampil di tabel)
// - ✅ Update (Edit berita)
// - ✅ Delete (Hapus dengan konfirmasi)

// ### 6. **UI/UX**
// - ✅ Modal fullscreen responsive
// - ✅ Sticky header modal
// - ✅ Scrollable content
// - ✅ Clean design dengan Tailwind

// ## Akses Halaman:
// ```
// http://localhost:3000/admin/berita