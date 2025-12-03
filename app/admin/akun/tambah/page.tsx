//app/admin/berita/tambah/page.tsx

import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import TambahAkun from '@/src/components/admin/pages/TambahAkun';

export default function TambahAkunPage() {
  return (
    <AdminLayout 
      activeMenu="Akun"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <TambahAkun />
    </AdminLayout>
  );
}