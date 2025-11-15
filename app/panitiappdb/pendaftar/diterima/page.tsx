'use client';

import Layout from '@/src/components/panitiappdb/layout/Layout';
import DaftarPendaftar from '@/src/components/panitiappdb/pages/DaftarPendaftar';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function PendaftarDiterimaPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Automatically set filter to DITERIMA
    const params = new URLSearchParams(searchParams.toString());
    if (!params.get('status')) {
      params.set('status', 'DITERIMA');
      router.push(`/panitiappdb/pendaftar?${params.toString()}`);
    }
  }, []);

  return (
    <Layout>
      <DaftarPendaftar />
    </Layout>
  );
}