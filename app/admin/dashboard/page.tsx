// app/admin/dashboard/page.tsx
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import AdminDashboard from '@/src/components/admin/pages/Dashboard';

export default function DashboardPage() {
  return (
    <AdminLayout>
      <AdminDashboard />
    </AdminLayout>
  )
}