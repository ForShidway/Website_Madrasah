// app/guest/homepage/page.tsx
import GuestLayout from '@/src/components/guest/layout/GuestLayout';
import Homepage from '@/src/components/guest/pages/Homepage';

export default function HomepagePage() {
  return (
    <GuestLayout>
      <Homepage />
    </GuestLayout>
  );
} 