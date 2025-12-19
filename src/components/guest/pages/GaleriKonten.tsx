// src/components/guest/pages/GaleriKonten.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Loader2, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  id: number;
  judul: string;
  imageUrl: string;
}

interface GaleriKontenProps {
  limit?: number;
  isHomepage?: boolean;
}

const GaleriKonten = ({ limit, isHomepage = false }: GaleriKontenProps) => {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  
  const itemsPerPage = 12; // 12 item per halaman

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch('/api/galeri');
        
        if (!res.ok) {
          throw new Error('Gagal memuat galeri');
        }
        
        const data = await res.json();
        console.log('Galeri data:', data);
        
        setGalleryItems(data);
      } catch (err) {
        console.error('Error fetching galeri:', err);
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('An unknown error occurred');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  // Pagination logic
  const displayItems = isHomepage 
    ? galleryItems.slice(0, limit || 3) 
    : galleryItems;

  const totalPages = Math.ceil(displayItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = displayItems.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerClass = isHomepage 
    ? "py-12 md:py-16 bg-gray-50" 
    : "container mx-auto px-4 py-12";

  if (loading) {
    return (
      <section className={containerClass}>
        <div className={`${isHomepage ? 'container mx-auto px-4' : ''}`}>
          <div className="text-center py-12">
            <Loader2 className="w-12 h-12 animate-spin mx-auto text-blue-600" />
            <p className="mt-4 text-gray-600">Memuat galeri...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={containerClass}>
        <div className={`${isHomepage ? 'container mx-auto px-4' : ''}`}>
          <div className="text-center py-12">
            <div className="bg-red-100 text-red-700 p-4 rounded-md inline-block">
              {error}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={containerClass}>
      <div className={`${isHomepage ? 'container mx-auto px-4' : ''}`}>
        {!isHomepage && (
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800">
              Galeri Kegiatan
            </h1>
            <p className="text-lg text-gray-600 mt-2">Momen dan kenangan dalam gambar.</p>
          </div>
        )}

        {galleryItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Belum ada foto untuk ditampilkan.</p>
          </div>
        ) : (
          <>
            <motion.div 
              className={`grid gap-6 ${
                isHomepage 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
              }`}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.05 } }
              }}
              initial="hidden"
              animate="visible"
              key={currentPage}
            >
              {currentItems.map((item) => (
                <Link key={item.id} href={`/guest/galeri/${item.id}`}>
                  <motion.div
                    className="group relative block w-full rounded-lg overflow-hidden shadow-md cursor-pointer"
                    style={{ aspectRatio: '4/3' }}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    {/* Image - full tanpa crop */}
                    <div className="relative w-full h-full bg-gray-100">
                      <Image
                        src={item.imageUrl}
                        alt={item.judul}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        style={{ objectFit: "cover" }}
                        className="transition-transform duration-500 ease-in-out group-hover:scale-105"
                      />
                    </div>
                    
                    {/* Overlay - background hitam 20% muncul saat hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-400 ease-in-out" />
                    
                    {/* Text - muncul saat hover dengan animasi smooth */}
                    <div className="absolute inset-0 flex items-end p-0 opacity-0 group-hover:opacity-100 transition-all duration-400 ease-in-out">
                      <div className="w-full bg-gradient-to-t from-black/70 via-black/40 to-transparent px-5 py-4 pt-8">
                        <h3 className="text-white font-semibold text-lg leading-tight drop-shadow-lg">
                          {item.judul}
                        </h3>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>

            {/* Pagination - hanya tampil di halaman full (bukan homepage) */}
            {!isHomepage && totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2 mt-12">
                {/* Previous Button */}
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* Next Button */}
                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Page Info */}
            {!isHomepage && totalPages > 1 && (
              <div className="text-center mt-4 text-gray-600">
                Halaman {currentPage} dari {totalPages} 
                <span className="ml-2">({displayItems.length} total foto)</span>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default GaleriKonten;