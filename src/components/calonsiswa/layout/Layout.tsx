//src/components/calonsiswa/layout/Layout.tsx

'use client';

import { useState, ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
  activeMenu?: string;
  userName?: string;
  userPhoto?: string;
  status?: 'pending' | 'approved' | 'rejected';
}

const Layout = ({ 
  children, 
  activeMenu = 'dashboard',
  userName,
  userPhoto,
  status 
}: LayoutProps) => {
  const [currentMenu, setCurrentMenu] = useState<string>(activeMenu);

  const handleMenuClick = (menuId: string) => {
    setCurrentMenu(menuId);
    console.log('Navigate to:', menuId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <div className="flex flex-1 pt-16">
        <Sidebar 
          activeMenu={currentMenu}
          onMenuClick={handleMenuClick}
          userName={userName}
          userPhoto={userPhoto}
          status={status}
        />

        <main className="flex-1 ml-64 p-2 min-h-screen">
          <div className="w-full px-4">
            {children}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Layout;