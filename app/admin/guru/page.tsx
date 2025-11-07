import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import GuruAdmin from '@/src/components/admin/pages/GuruAdmin';

export default function GuruAdminPage() {
  return (
    <AdminLayout 
      activeMenu="guru"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <GuruAdmin />
    </AdminLayout>
  );
}