import Layout from '@/src/components/panitiappdb/layout/Layout';
import DetailPendaftar from '@/src/components/panitiappdb/pages/DetailPendaftar';

export default function DetailPendaftarPage({ 
  params 
}: { 
  params: { id: string } 
}) {
  return (
    <Layout>
      <DetailPendaftar id={params.id} />
    </Layout>
  );
}