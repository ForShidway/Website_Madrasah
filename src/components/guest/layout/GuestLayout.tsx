'use client';

import { ReactNode } from 'react';
import GuestHeader from './GuestHeader';
import GuestFooter from './GuestFooter';

interface GuestLayoutProps {
  children: ReactNode;
}

const GuestLayout = ({ children }: GuestLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <GuestHeader />
      
      <main className="flex-1">
        {children}
      </main>
      
      <GuestFooter />
    </div>
  );
};

export default GuestLayout;