// app/admin/visi-misi/page.tsx
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import VisiMisiAdmin from '@/src/components/admin/pages/VisiMisiAdmin';

export default function VisiMisiAdminPage() {
  return (
    <AdminLayout activeMenu="visi-misi" adminName="Admin Sekolah" adminRole="Administrator">
      <VisiMisiAdmin />
    </AdminLayout>
  );
}