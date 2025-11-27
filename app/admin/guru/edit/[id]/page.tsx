//app/admin/guru/edit/[id]/page.tsx

import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import EditGuru from '@/src/components/admin/pages/EditGuru';

// Tambahkan async dan await params
export default async function EditGuruPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  // Await params untuk Next.js 13+
  const resolvedParams = await params;
  
  return (
    <AdminLayout 
      activeMenu="guru"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <EditGuru guruId={parseInt(resolvedParams.id)} />
    </AdminLayout>
  );
}