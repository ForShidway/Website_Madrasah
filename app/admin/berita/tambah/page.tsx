//app/admin/berita/tambah/page.tsx

import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import TambahBeritaAdmin from '@/src/components/admin/pages/TambahBeritaAdmin';

export default function TambahBeritaPage() {
  return (
        <AdminLayout>
          <TambahBeritaAdmin />
        </AdminLayout>  );
}