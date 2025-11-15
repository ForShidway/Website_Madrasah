// src/components/panitiappdb/layout/Layout.tsx
// FILE 4 dari 10 - COPY SEMUA CODE INI
// INI YANG PALING PENTING - FILE INI YANG MENGATUR SIDEBAR DI KIRI

'use client';

import { ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header - Fixed di atas */}
      <Header />

      {/* Container untuk Sidebar + Content */}
      <div className="flex flex-1 pt-16">
        {/* Sidebar - Fixed di kiri */}
        <Sidebar />

        {/* Main Content - Margin kiri 256px (64 x 4 = w-64) */}
        <main className="flex-1 ml-64 p-6 min-h-screen">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;