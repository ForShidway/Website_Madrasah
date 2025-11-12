//app/admin/akun/page.tsx

import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import AkunAdmin from '@/src/components/admin/pages/AkunAdmin';

export default function AkunPage() {
  return (
    <AdminLayout 
      activeMenu="akun"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <AkunAdmin />
    </AdminLayout>
  );
}