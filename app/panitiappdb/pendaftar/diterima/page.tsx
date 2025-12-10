'use client';

import Layout from '@/src/components/panitiappdb/layout/Layout';
import DaftarPendaftar from '@/src/components/panitiappdb/pages/DaftarPendaftar';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, Suspense } from 'react';

function PendaftarDiterimaClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Automatically set filter to DITERIMA
    const params = new URLSearchParams(searchParams.toString());
    if (!params.get('status')) {
      params.set('status', 'DITERIMA');
      router.push(`/panitiappdb/pendaftar?${params.toString()}`);
    }
  }, [searchParams, router]);

  return <DaftarPendaftar />;
}


export default function PendaftarDiterimaPage() {
  return (
    <Layout>
      <Suspense fallback={<div>Loading...</div>}>
        <PendaftarDiterimaClient />
      </Suspense>
    </Layout>
  );
}
