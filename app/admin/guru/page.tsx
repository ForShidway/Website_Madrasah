import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import GuruAdmin from '@/src/components/admin/pages/GuruAdmin';

export default function GuruAdminPage() {
  return (
    <AdminLayout>
          <GuruAdmin />
        </AdminLayout>
  );
}