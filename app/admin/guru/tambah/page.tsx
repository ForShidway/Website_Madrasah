import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import TambahGuruAdmin from '@/src/components/admin/pages/TambahGuruAdmin';

export default function TambahGuruPage() {
  return (
    <AdminLayout 
      activeMenu="guru"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <TambahGuruAdmin />
    </AdminLayout>
  );
}