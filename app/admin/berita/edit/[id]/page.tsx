// app/admin/berita/edit/[id]/page.tsx

import AdminLayout from '@/src/components/admin/layout/AdminLayout';
// Mengubah import dari GuestLayout dan BeritaDetail ke AdminLayout dan TambahBeritaAdmin
import TambahBeritaAdmin from '@/src/components/admin/pages/TambahBeritaAdmin'; 

export default function EditBeritaAdminPage({ params }: { params: { id: string } }) {
  const beritaId = parseInt(params.id);

  if (isNaN(beritaId)) {
    return (
      <AdminLayout activeMenu="berita" adminName="Admin Sekolah" adminRole="Administrator">
        <div className="p-8 text-center text-red-500 font-bold">400 - ID Berita Tidak Valid</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      activeMenu="berita"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <TambahBeritaAdmin editMode={true} beritaId={beritaId} />
    </AdminLayout>
  );
}