import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import PengaturanPpdbAdmin from '@/src/components/admin/pages/PengaturanPpdbAdmin';

export default function PengaturanPpdbPage() {
  return (
    <AdminLayout 
      activeMenu="pengaturan-ppdb"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <PengaturanPpdbAdmin />
    </AdminLayout>
  );
}
