// app/admin/akun/edit/[id]/page.tsx
import { Suspense } from 'react';
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import EditAkun from '@/src/components/admin/pages/EditAkun';
import { Loader } from 'lucide-react';

// This is a Server-Component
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
            <Loader className="w-12 h-12 animate-spin text-green-700 mx-auto mb-4" />
            <p className="mt-4 text-gray-600">Memuat Halaman...</p>
          </div>
        </div>
      }>
        <EditAkun />
      </Suspense>
    </AdminLayout>
  );
}
