//app/admin/guru/edit/[id]/page.tsx

import { Suspense } from 'react';
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import EditGuru from '@/src/components/admin/pages/EditGuru';
import { Loader } from 'lucide-react';

export default async function EditGuruPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  
  return (
    <AdminLayout>
      <Suspense fallback={
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Loader className="w-12 h-12 animate-spin text-green-700 mx-auto mb-4" />
            <p className="mt-4 text-gray-600">Memuat data guru...</p>
          </div>
        </div>
      }>
        <EditGuru guruId={Number(id)} />
      </Suspense>
    </AdminLayout>
  );
}
