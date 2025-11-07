'use client';

import { BeritaProvider } from '@/src/context/BeritaContext';
import { ReactNode } from 'react';

export default function AdminLayout({ 
  children 
}: { 
  children: ReactNode 
}) {
  return (
    <BeritaProvider>
      <div className="min-h-screen bg-gray-100">
        {children}
      </div>
    </BeritaProvider>
  );
}