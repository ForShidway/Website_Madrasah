// // app/admin/berita/edit/[id]/page.tsx

// import AdminLayout from '@/src/components/admin/layout/AdminLayout';
// // Mengubah import dari GuestLayout dan BeritaDetail ke AdminLayout dan TambahBeritaAdmin
// import TambahBeritaAdmin from '@/src/components/admin/pages/TambahBeritaAdmin'; 

// export default function EditBeritaAdminPage({ params }: { params: { id: string } }) {
//   const beritaId = parseInt(params.id);

//   if (isNaN(beritaId)) {
//     return (
//       <AdminLayout activeMenu="berita" adminName="Admin Sekolah" adminRole="Administrator">
//         <div className="p-8 text-center text-red-500 font-bold">400 - ID Berita Tidak Valid</div>
//       </AdminLayout>
//     );
//   }

//   return (
//     <AdminLayout
//       activeMenu="berita"
//       adminName="Admin Sekolah"
//       adminRole="Administrator"
//     >
//       <TambahBeritaAdmin editMode={true} beritaId={beritaId} />
//     </AdminLayout>
//   );
// }

// app/admin/berita/edit/[id]/page.tsx
import AdminLayout from '@/src/components/admin/layout/AdminLayout';
import TambahBeritaAdmin from '@/src/components/admin/pages/TambahBeritaAdmin';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditBeritaAdminPage({ params }: PageProps) {
  // Await params untuk Next.js 15
  const resolvedParams = await params;
  const beritaId = parseInt(resolvedParams.id);

  if (isNaN(beritaId)) {
    return (
      <AdminLayout 
        activeMenu="berita" 
        adminName="Admin Sekolah" 
        adminRole="Administrator"
      >
        <div className="p-8 text-center">
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-8">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-red-600 mb-2">
              400 - ID Berita Tidak Valid
            </h2>
            <p className="text-gray-600 mb-6">
              Format ID berita tidak sesuai. Silakan kembali ke daftar berita.
            </p>
            
            
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      activeMenu="berita"
      adminName="Admin Sekolah"
      adminRole="Administrator"
    >
      <TambahBeritaAdmin editMode={true} beritaId={beritaId} />
    </AdminLayout>
  );
}