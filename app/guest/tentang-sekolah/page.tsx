// app/tentang-sekolah/page.tsx
import GuestLayout from '@/src/components/guest/layout/GuestLayout';
import TentangSekolahGuest from '@/src/components/guest/pages/TentangSekolahGuest';

export default function TentangSekolahPage() {
  return (
    <GuestLayout>
      <TentangSekolahGuest />
    </GuestLayout>
  );
}