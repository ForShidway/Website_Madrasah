import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import AdminDashboard from '@/src/components/admin/pages/Dashboard';

export default function AdminDashboardPage() {
  return (
    <AdminLayout 
      activeMenu="dashboard"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <AdminDashboard />
    </AdminLayout>
  );
}