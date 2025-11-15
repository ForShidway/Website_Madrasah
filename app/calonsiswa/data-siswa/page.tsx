//src/

import Layout from '@/src/components/calonsiswa/layout/Layout';
import DataSiswa from '@/src/components/calonsiswa/pages/DataSiswa';

export default function DataSiswaPage() {
  return (
    <Layout 
      activeMenu="data-siswa"
      userName="Fajar Shidiq"
      status="pending"
    >
      <DataSiswa />
    </Layout>
  );
}