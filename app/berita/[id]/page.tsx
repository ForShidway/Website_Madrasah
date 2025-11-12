import GuestLayout from '@/src/components/guest/layout/GuestLayout';
import BeritaDetail from '@/src/components/guest/pages/BeritaDetail';

export default function BeritaDetailPage({ params }: { params: { id: string } }) {
  return (
    <GuestLayout>
      <BeritaDetail beritaId={parseInt(params.id)} />
    </GuestLayout>
  );
}

