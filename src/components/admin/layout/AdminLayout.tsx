// src/components/admin/layout/AdminLayout.tsx
'use client';

import { useState, ReactNode } from 'react';
import AdminHeader from './AdminHeader';
import AdminSidebar from './AdminSidebar';
import AdminFooter from './AdminFooter';

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    // Di desktop: toggle collapse
    // Di mobile: toggle open/close
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    } else {
      setIsMobileSidebarOpen(!isMobileSidebarOpen);
    }
  };

  const closeMobileSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <AdminHeader onToggleSidebar={toggleSidebar} />

      {/* Main Container */}
      <div className="flex flex-1 pt-14">
        {/* Sidebar */}
        <AdminSidebar 
          isCollapsed={isSidebarCollapsed}
          isMobileOpen={isMobileSidebarOpen}
          onClose={closeMobileSidebar}
        />

        {/* Mobile Overlay */}
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={closeMobileSidebar}
          ></div>
        )}

        {/* Main Content */}
        <main 
          className={`flex-1 transition-all duration-300 flex flex-col ${
            isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-56'
          }`}
        >
          {/* Content Area - Takes up remaining space */}
          <div className="flex-1 w-full p-4 sm:p-6 lg:p-8 bg-white">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </div>

          {/* Footer - Always at bottom of main content */}
          <AdminFooter />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;