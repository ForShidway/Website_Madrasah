//app/admin/berita/edit/[id]/page.tsx

import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import EditBeritaAdmin from '@/src/components/admin/pages/EditBeritaAdmin';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditBeritaPage({ params }: PageProps) {
  const resolvedParams = await params;

  return (
    <AdminLayout 
      activeMenu="berita"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <EditBeritaAdmin />
    </AdminLayout>
  );
}