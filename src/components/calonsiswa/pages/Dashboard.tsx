import React from 'react';
import Layout from '../layout/Layout';

const Dashboard: React.FC = () => {
  return (
    <Layout 
      activeMenu="dashboard"
      userName="Fajar Shidiq"
      status="pending"
    >
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Selamat Datang di Portal Calon Siswa
        </h1>
        <p className="text-gray-600 mb-6">
          Silakan lengkapi data pendaftaran Anda melalui menu di sebelah kiri.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <h3 className="font-semibold text-green-800 mb-2">Data Siswa</h3>
            <p className="text-sm text-gray-600">Isi data pribadi calon siswa</p>
          </div>
          
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <h3 className="font-semibold text-blue-800 mb-2">Data Orang Tua</h3>
            <p className="text-sm text-gray-600">Isi data orang tua/wali</p>
          </div>
          
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
            <h3 className="font-semibold text-purple-800 mb-2">Upload Dokumen</h3>
            <p className="text-sm text-gray-600">Upload berkas pendaftaran</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;