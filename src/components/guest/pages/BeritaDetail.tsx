// //src/components/guest/pages/BeritaDetail.tsx
// 'use client';

// import { useState, useEffect } from 'react';
// import { useParams, useRouter } from 'next/navigation';
// import { Calendar, User } from 'lucide-react';
// import Link from 'next/link';

// interface Berita {
//   id: number;
//   judul: string;
//   isiBerita: string;
//   gambar: string;
//   dokumenPdf: string;
//   tanggal: string;
// }

// const BeritaDetail = () => {
//   const params = useParams();
//   const router = useRouter();
//   const [berita, setBerita] = useState<Berita | null>(null);
//   const [beritaTerbaru, setBeritaTerbaru] = useState<Berita[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);
  
//   const beritaId = params?.id ? parseInt(params.id as string) : null;

//   useEffect(() => {
//     if (beritaId) {
//       fetchBeritaDetail();
//       fetchBeritaTerbaru();
//     }
//   }, [beritaId]);

//   const fetchBeritaDetail = async () => {
//     try {
//       setLoading(true);
//       setError(false);
//       const response = await fetch(`/api/berita/${beritaId}`);
//       const result = await response.json();
      
//       if (result.success && result.data) {
//         setBerita(result.data);
//       } else {
//         setError(true);
//       }
//     } catch (err) {
//       console.error('Error fetching berita:', err);
//       setError(true);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchBeritaTerbaru = async () => {
//     try {
//       const response = await fetch('/api/berita');
//       const result = await response.json();
      
//       if (result.success && result.data) {
//         const filtered = result.data
//           .filter((b: Berita) => b.id !== beritaId)
//           .slice(0, 5);
//         setBeritaTerbaru(filtered);
//       }
//     } catch (err) {
//       console.error('Error fetching berita terbaru:', err);
//     }
//   };

//   const stripHtml = (html: string, maxLength: number = 60) => {
//     if (!html) return '';
//     const tmp = document.createElement('div');
//     tmp.innerHTML = html;
//     const text = tmp.textContent || tmp.innerText || '';
//     return text.length > maxLength ? text.substring(0, maxLength) + '....' : text;
//   };

//   if (loading) {
//     return (
//       <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600 mx-auto mb-4"></div>
//           <p className="text-gray-600 font-medium">Memuat berita...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error || !berita) {
//     return (
//       <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center max-w-md mx-auto px-6">
//           <div className="text-6xl mb-6">📰</div>
//           <h2 className="text-3xl font-bold text-gray-800 mb-3">Berita Tidak Ditemukan</h2>
//           <p className="text-gray-600 mb-6">Maaf, berita yang Anda cari tidak dapat ditemukan atau sudah dihapus.</p>
//           <button
//             onClick={() => router.push('/berita')}
//             className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg"
//           >
//             Kembali ke Daftar Berita
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full bg-gray-50 min-h-screen">
//       {/* Content Section */}
//       <div className="container mx-auto px-4 sm:px-6 py-8">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
//           {/* Main Content - Berita Detail */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//               {/* Gambar Berita */}
//               {berita.gambar && (
//                 <div className="relative w-full h-64 sm:h-80 lg:h-96 bg-gray-200">
//                   <img
//                     src={berita.gambar}
//                     alt={berita.judul}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               )}

//               {/* Konten */}
//               <div className="p-6 sm:p-8">
//                 {/* Judul */}
//                 <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
//                   {berita.judul}
//                 </h1>

//                 {/* Meta Info */}
//                 <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-6 pb-6 border-b border-gray-200">
//                   <div className="flex items-center space-x-2 text-gray-600">
//                     <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
//                       <User className="w-5 h-5" />
//                     </div>
//                     <span className="font-medium text-sm sm:text-base">Admin</span>
//                   </div>
//                   <div className="flex items-center space-x-2 text-gray-600">
//                     <Calendar className="w-5 h-5" />
//                     <span className="text-sm sm:text-base">{new Date(berita.tanggal).toLocaleDateString('id-ID', {
//                       day: 'numeric',
//                       month: 'long',
//                       year: 'numeric'
//                     })}</span>
//                   </div>
//                 </div>

//                 {/* Isi Berita */}
//                 <div 
//                   className="berita-content text-gray-700 leading-relaxed"
//                   dangerouslySetInnerHTML={{ __html: berita.isiBerita }}
//                 />

//                 {/* Dokumen PDF */}
//                 {berita.dokumenPdf && (
//                   <div className="mt-8 p-6 bg-red-50 rounded-xl border-2 border-red-200">
//                     <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//                       <div className="flex items-center space-x-3">
//                         <div className="text-red-600 text-3xl">📄</div>
//                         <div>
//                           <h3 className="font-semibold text-gray-800">Dokumen Pendukung</h3>
//                           <p className="text-sm text-gray-600">{berita.dokumenPdf}</p>
//                         </div>
//                       </div>
//                       <button className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-2 rounded-lg transition-colors">
//                         Download PDF
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Sidebar - Berita Terbaru */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-xl shadow-lg p-6 lg:sticky lg:top-6">
//               <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">Berita Terbaru</h2>
              
//               {beritaTerbaru.length > 0 ? (
//                 <div className="space-y-4">
//                   {beritaTerbaru.map((item) => (
//                     <Link
//                       key={item.id}
//                       href={`/berita/${item.id}`}
//                       className="flex space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group cursor-pointer"
//                     >
//                       {/* Thumbnail */}
//                       <div className="flex-shrink-0">
//                         {item.gambar ? (
//                           <img
//                             src={item.gambar}
//                             alt={item.judul}
//                             className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg"
//                           />
//                         ) : (
//                           <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-lg flex items-center justify-center">
//                             <span className="text-green-400 text-2xl">📰</span>
//                           </div>
//                         )}
//                       </div>

//                       {/* Info */}
//                       <div className="flex-1 min-w-0">
//                         <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 group-hover:text-green-600 transition-colors">
//                           {stripHtml(item.judul, 50)}
//                         </h3>
//                         <div className="flex items-center space-x-1 text-xs text-gray-500">
//                           <Calendar className="w-3 h-3" />
//                           <span>{new Date(item.tanggal).toLocaleDateString('id-ID', {
//                             day: 'numeric',
//                             month: 'long',
//                             year: 'numeric'
//                           })}</span>
//                         </div>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               ) : (
//                 <div className="text-center py-8">
//                   <div className="text-gray-300 text-4xl mb-2">📰</div>
//                   <p className="text-gray-500 text-sm">Belum ada berita lainnya</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Navigation Button */}
//         <div className="mt-8 flex justify-center">
//           <button
//             onClick={() => router.push('/berita')}
//             className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg hover:shadow-xl"
//           >
//             ← Kembali ke Daftar Berita
//           </button>
//         </div>
//       </div>

//       <style jsx>{`
//         .berita-content {
//           font-size: 1.05rem;
//           line-height: 1.8;
//         }
//         .berita-content p {
//           margin-bottom: 1.25rem;
//         }
//         .berita-content h1, 
//         .berita-content h2, 
//         .berita-content h3 {
//           font-weight: 700;
//           margin-top: 2rem;
//           margin-bottom: 1rem;
//           color: #1f2937;
//         }
//         .berita-content h1 {
//           font-size: 1.875rem;
//         }
//         .berita-content h2 {
//           font-size: 1.5rem;
//         }
//         .berita-content h3 {
//           font-size: 1.25rem;
//         }
//         .berita-content ul, 
//         .berita-content ol {
//           margin-left: 1.5rem;
//           margin-bottom: 1.25rem;
//           padding-left: 0.5rem;
//         }
//         .berita-content li {
//           margin-bottom: 0.5rem;
//         }
//         .berita-content strong {
//           font-weight: 600;
//           color: #111827;
//         }
//         .berita-content a {
//           color: #059669;
//           text-decoration: underline;
//         }
//         .berita-content a:hover {
//           color: #047857;
//         }
//         .line-clamp-2 {
//           display: -webkit-box;
//           -webkit-line-clamp: 2;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default BeritaDetail;

// src/components/guest/pages/BeritaDetail.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, User, FileText, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Berita {
  id: number;
  judul: string;
  isiBerita: string;
  gambar: string | null;
  dokumenPdf: string | null;
  tanggal: string;
  author?: {
    name: string;
  };
}

interface BeritaFromServer {
  id: number;
  judul: string;
  isiBerita: string;
  gambar: string | null;
  dokumenPdf: string | null;
  tanggal: string; // ISO string
  author?: { name?: string } | null;
}

interface BeritaDetailProps {
  beritaId?: number;
  initialData?: BeritaFromServer | null;
}

const BeritaDetail = ({ beritaId, initialData = null }: BeritaDetailProps) => {
  const router = useRouter();
  const [berita, setBerita] = useState<Berita | null>(null);
  const [beritaTerbaru, setBeritaTerbaru] = useState<Berita[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // If server provided initial data, use it and skip client fetch
    if (initialData) {
      setBerita({
        id: initialData.id,
        judul: initialData.judul,
        isiBerita: initialData.isiBerita,
        gambar: initialData.gambar,
        dokumenPdf: initialData.dokumenPdf,
        tanggal: initialData.tanggal,
        author: initialData.author as any,
      });
      setLoading(false);
      // still fetch latest list for sidebar
      fetchBeritaTerbaru();
      return;
    }

    if (beritaId) {
      console.log('[BeritaDetail] beritaId=', beritaId);
      fetchBeritaDetail();
      fetchBeritaTerbaru();
    }
  }, [beritaId, initialData]);

  const fetchBeritaDetail = async () => {
    try {
      setLoading(true);
      setError(false);
      
      const response = await fetch(`/api/berita/${beritaId}`, {
        cache: 'no-store'
      });
      
      const result = await response.json();

      if (result.success && result.data) {
        setBerita(result.data);
      } else {
        console.error('Failed to fetch berita:', result.message, result);
        setErrorMessage(result.message || 'Gagal mengambil data');
        setError(true);
      }
    } catch (err) {
      console.error('Error fetching berita:', err);
      setErrorMessage((err as Error).message || 'Error fetching berita');
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const fetchBeritaTerbaru = async () => {
    try {
      const response = await fetch('/api/berita');
      const result = await response.json();

      if (result.success && result.data) {
        const filtered = result.data
          .filter((b: Berita) => b.id !== beritaId)
          .slice(0, 5);
        setBeritaTerbaru(filtered);
      }
    } catch (err) {
      console.error('Error fetching berita terbaru:', err);
    }
  };

  const stripHtml = (html: string, maxLength: number = 60) => {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const text = tmp.textContent || tmp.innerText || '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    event.currentTarget.style.display = 'none';
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Memuat berita...</p>
        </div>
      </div>
    );
  }

  if (error || !berita) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="text-6xl mb-6">📰</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Berita Tidak Ditemukan</h2>
          <p className="text-gray-600 mb-2">
            Maaf, berita yang Anda cari tidak dapat ditemukan atau sudah dihapus.
          </p>
          {errorMessage && (
            <p className="text-sm text-red-600 mb-4">Error: {errorMessage}</p>
          )}
          <button
            onClick={() => router.push('/berita')}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg"
          >
            Kembali ke Daftar Berita
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Content Section */}
      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content - Berita Detail */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Gambar Berita */}
              {berita.gambar && (
                <div className="relative w-full h-64 sm:h-80 lg:h-96 bg-gray-200">
                  <img
                    src={berita.gambar}
                    alt={berita.judul}
                    className="w-full h-full object-cover"
                    onError={handleImageError}
                  />
                </div>
              )}

              {/* Konten */}
              <div className="p-6 sm:p-8">
                {/* Judul */}
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  {berita.judul}
                </h1>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-sm sm:text-base">
                      {berita.author?.name || 'Admin'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Calendar className="w-5 h-5" />
                    <span className="text-sm sm:text-base">
                      {new Date(berita.tanggal).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                {/* Isi Berita */}
                <div
                  className="berita-content text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: berita.isiBerita }}
                />

                {/* Dokumen PDF */}
                {berita.dokumenPdf && (
                  <div className="mt-8 p-6 bg-red-50 rounded-xl border-2 border-red-200">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <FileText className="text-red-600 w-8 h-8" />
                        <div>
                          <h3 className="font-semibold text-gray-800">Dokumen Pendukung</h3>
                          <p className="text-sm text-gray-600">File PDF tersedia untuk diunduh</p>
                        </div>
                      </div>
{/*                       
                        href={berita.dokumenPdf}
                        download
                        className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-2 rounded-lg transition-colors text-center"
                      >
                        Download PDF
                      </a> */}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar - Berita Terbaru */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 lg:sticky lg:top-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">
                Berita Terbaru
              </h2>

              {beritaTerbaru.length > 0 ? (
                <div className="space-y-4">
                  {beritaTerbaru.map((item) => (
                    <Link
                      key={item.id}
                      href={`/berita/${item.id}`}
                      className="flex space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group cursor-pointer"
                    >
                      {/* Thumbnail */}
                      <div className="flex-shrink-0">
                        {item.gambar ? (
                          <img
                            src={item.gambar}
                            alt={item.judul}
                            className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              const parent = e.currentTarget.parentElement;
                              if (parent) {
                                parent.innerHTML = '<div class="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-lg flex items-center justify-center"><span class="text-green-400 text-2xl">📰</span></div>';
                              }
                            }}
                          />
                        ) : (
                          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-lg flex items-center justify-center">
                            <span className="text-green-400 text-2xl">📰</span>
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 group-hover:text-green-600 transition-colors">
                          {stripHtml(item.judul, 50)}
                        </h3>
                        <div className="flex items-center space-x-1 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>
                            {new Date(item.tanggal).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-gray-300 text-4xl mb-2">📰</div>
                  <p className="text-gray-500 text-sm">Belum ada berita lainnya</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => router.push('/berita')}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg hover:shadow-xl flex items-center space-x-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Kembali ke Daftar Berita</span>
          </button>
        </div>
      </div>

      {/* Global Styles untuk Berita Content */}
      <style jsx global>{`
        .berita-content {
          font-size: 1.05rem;
          line-height: 1.8;
        }
        
        .berita-content p {
          margin-bottom: 1.25rem;
        }
        
        .berita-content h1,
        .berita-content h2,
        .berita-content h3 {
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 1rem;
          color: #1f2937;
        }
        
        .berita-content h1 {
          font-size: 1.875rem;
        }
        
        .berita-content h2 {
          font-size: 1.5rem;
        }
        
        .berita-content h3 {
          font-size: 1.25rem;
        }
        
        .berita-content ul,
        .berita-content ol {
          margin-left: 1.5rem;
          margin-bottom: 1.25rem;
          padding-left: 0.5rem;
        }
        
        .berita-content li {
          margin-bottom: 0.5rem;
        }
        
        .berita-content strong {
          font-weight: 600;
          color: #111827;
        }
        
        .berita-content a {
          color: #059669;
          text-decoration: underline;
        }
        
        .berita-content a:hover {
          color: #047857;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default BeritaDetail;

