'use client';

import { useState, ReactNode } from 'react';
import AdminHeader from './AdminHeader';
import AdminSidebar from './AdminSidebar';
import AdminFooter from './AdminFooter';

interface AdminLayoutProps {
  children: ReactNode;
  activeMenu?: string;
  adminName?: string;
  adminPhoto?: string;
  adminRole?: string;
}

const AdminLayout = ({ 
  children, 
  activeMenu = 'dashboard',
  adminName,
  adminPhoto,
  adminRole
}: AdminLayoutProps) => {
  const [currentMenu, setCurrentMenu] = useState(activeMenu);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleMenuClick = (menuId: string) => {
    setCurrentMenu(menuId);
    console.log('Navigate to:', menuId);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <AdminHeader onToggleSidebar={toggleSidebar} />

      <div className="flex flex-1 pt-16">
        <AdminSidebar 
          activeMenu={currentMenu}
          onMenuClick={handleMenuClick}
          adminName={adminName}
          adminPhoto={adminPhoto}
          adminRole={adminRole}
        />

        <main className="flex-1 ml-64 p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      <AdminFooter />
    </div>
  );
};

export default AdminLayout;