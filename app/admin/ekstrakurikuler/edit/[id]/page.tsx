// app/admin/ekstrakurikuler/edit/[id]/page.tsx
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import EditEkstrakurikuler from '@/src/components/admin/pages/EditEkstrakurikuler';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditEkstrakurikulerPage({ params }: PageProps) {
    const { id } = await params;
    return (
        <AdminLayout>
            <EditEkstrakurikuler id={id} />
        </AdminLayout>
    );
}
