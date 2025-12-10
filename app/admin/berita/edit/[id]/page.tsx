//app/admin/berita/edit/[id]/page.tsx

import { Suspense } from 'react';
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import EditBeritaAdmin from '@/src/components/admin/pages/EditBeritaAdmin';
import { Loader } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditBeritaPage({ params }: PageProps) {
  const resolvedParams = await params;

  return (
    <AdminLayout>
      <Suspense fallback={
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Loader className="w-12 h-12 animate-spin text-green-700 mx-auto mb-4" />
            <p className="mt-4 text-gray-600">Memuat editor...</p>
          </div>
        </div>
      }>
        <EditBeritaAdmin />
      </Suspense>
    </AdminLayout>
  );
}