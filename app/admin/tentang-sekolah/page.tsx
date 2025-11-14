// app/admin/tentang-sekolah/page.tsx
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import TentangSekolahAdmin from '@/src/components/admin/pages/TentangSekolahAdmin';

export default function TentangSekolahAdminPage() {
  return (
    <AdminLayout activeMenu="tentang-sekolah" adminName="Admin Sekolah" adminRole="Administrator">
      <TentangSekolahAdmin />
    </AdminLayout>
  );
}