//src/app/guest/galeri/[id]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, User, Loader2 } from 'lucide-react';
import GuestLayout from '@/src/components/guest/layout/GuestLayout';

interface GalleryItem {
  id: number;
  judul: string;
  imageUrl: string;
  createdAt: string;
  author: {
    name: string;
  };
}

const GalleryDetailPageContent = () => {
  const params = useParams();
  const id = params?.id as string;

  const [item, setItem] = useState<GalleryItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError('ID tidak ditemukan');
      setLoading(false);
      return;
    }

    const fetchItem = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`/api/galeri/${id}`);
        
        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || 'Gagal memuat detail item galeri.');
        }
        
        const data = await res.json();
        setItem(data);
      } catch (err: any) {
        console.error('Fetch error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchItem();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20">
        <Loader2 className="w-12 h-12 animate-spin mx-auto text-blue-600" />
        <p className="mt-4 text-gray-600">Memuat...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="bg-red-100 text-red-700 p-4 rounded-md inline-block mb-4">
          {error}
        </div>
        <div>
          <Link href="/guest/galeri" className="text-blue-600 hover:underline">
            Kembali ke Galeri
          </Link>
        </div>
      </div>
    );
  }
  
  if (!item) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-xl">Item tidak ditemukan.</p>
        <Link href="/guest/galeri" className="text-blue-600 hover:underline mt-4 inline-block">
          Kembali ke Galeri
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <Link href="/guest/galeri" className="inline-flex items-center text-blue-600 hover:underline mb-8 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Kembali ke Galeri
        </Link>

        <motion.div 
          layoutId={`card-${item.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-gray-800 text-center mb-4">
            {item.judul}
          </h1>

          <div className="flex justify-center items-center text-gray-600 mb-8 space-x-6">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              <span>
                {new Date(item.createdAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
            <div className="flex items-center">
              <User className="w-5 h-5 mr-2" />
              <span>{item.author.name}</span>
            </div>
          </div>

          <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-lg shadow-2xl overflow-hidden bg-gray-200">
            <Image
              src={item.imageUrl}
              alt={item.judul}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 1024px) 100vw, 80vw"
              priority
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default function GalleryDetailPage() {
  return (
    <GuestLayout>
      <GalleryDetailPageContent />
    </GuestLayout>
  );
}