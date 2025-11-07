import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import TambahGuruAdmin from '@/src/components/admin/pages/TambahGuruAdmin';

export default function EditGuruPage({ params }: { params: { id: string } }) {
  return (
    <AdminLayout 
      activeMenu="guru"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <TambahGuruAdmin 
        editMode={true}
        guruId={parseInt(params.id)}
      />
    </AdminLayout>
  );
}