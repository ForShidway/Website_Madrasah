import { Suspense } from 'react';
import Layout from '@/src/components/panitiappdb/layout/Layout';
import DaftarPendaftar from '@/src/components/panitiappdb/pages/DaftarPendaftar';

export default function PendaftarPage() {
  return (
    <Layout>
      <Suspense fallback={<div>Loading...</div>}>
        <DaftarPendaftar />
      </Suspense>
    </Layout>
  );
}