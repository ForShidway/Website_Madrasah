'use client';

import Layout from '@/src/components/panitiappdb/layout/Layout';
import DaftarPendaftar from '@/src/components/panitiappdb/pages/DaftarPendaftar';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, Suspense } from 'react';

function PendaftarDitolakClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Automatically set filter to DITOLAK
    const params = new URLSearchParams(searchParams.toString());
    if (!params.get('status')) {
      params.set('status', 'DITOLAK');
      router.push(`/panitiappdb/pendaftar?${params.toString()}`);
    }
  }, [searchParams, router]);

  return <DaftarPendaftar />;
}


export default function PendaftarDitolakPage() {
  return (
    <Layout>
      <Suspense fallback={<div>Loading...</div>}>
        <PendaftarDitolakClient />
      </Suspense>
    </Layout>
  );
}
