// app/admin/akun/edit/[id]/page.tsx

import { Suspense } from 'react';
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import EditAkun from '@/src/components/admin/pages/EditAkun';

function EditAkunContent({ params }: { params: { id: string } }) {
  return <EditAkun userId={params.id} />;
}

export default function EditAkunPage({ params }: { params: { id: string } }) {
  return (
    <AdminLayout 
      activeMenu="Kelola Akun"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <Suspense fallback={
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
            <p className="mt-4 text-gray-600">Memuat data...</p>
          </div>
        </div>
      }>
        <EditAkunContent params={params} />
      </Suspense>
    </AdminLayout>
  );
}