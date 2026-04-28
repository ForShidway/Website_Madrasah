// app/admin/ekstrakurikuler/page.tsx
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import EkstrakurikulerAdmin from '@/src/components/admin/pages/EkstrakurikulerAdmin';

export default function EkstrakurikulerPage() {
    return (
        <AdminLayout>
            <EkstrakurikulerAdmin />
        </AdminLayout>
    );
}
