//app/panitiappdb/pendaftar/[id]/page.tsx
import Layout from '@/src/components/panitiappdb/layout/Layout';
import DetailPendaftar from '@/src/components/panitiappdb/pages/DetailPendaftar';

export default async function DetailPendaftarPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const {id} = await params;
  return (
    <Layout>
      <DetailPendaftar id={id} />
    </Layout>
  );
}