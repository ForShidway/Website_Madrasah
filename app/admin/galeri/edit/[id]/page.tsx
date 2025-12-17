//src/app/admin/galeri/edit/[id]/page.tsx
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import EditGaleriAdmin from '@/src/components/admin/pages/EditGaleriAdmin';

export default function EditGaleriPage() {
  return (
    <AdminLayout>
        <EditGaleriAdmin />
    </AdminLayout>
  );
}
