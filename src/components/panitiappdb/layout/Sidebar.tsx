// src/components/panitiappdb/layout/Sidebar.tsx
'use client';

import { useState, useEffect } from 'react';
import { Home, Users, UserCheck, UserX, BarChart3, X } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

interface SidebarProps {
  isCollapsed?: boolean;
  isMobileOpen?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ 
  isCollapsed = false,
  isMobileOpen = false,
  onClose
}: SidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  useEffect(() => {
    // Set active menu based on current path
    if (pathname.includes('statistik')) {
      setActiveMenu('statistik');
    } else if (pathname.includes('diterima')) {
      setActiveMenu('diterima');
    } else if (pathname.includes('ditolak')) {
      setActiveMenu('ditolak');
    } else if (pathname.includes('pendaftar')) {
      setActiveMenu('pendaftar');
    } else {
      setActiveMenu('dashboard');
    }
  }, [pathname]);
  
  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <Home className="w-5 h-5" />,
      path: '/panitiappdb/dashboard'
    },
    {
      id: 'pendaftar',
      label: 'Semua Pendaftar',
      icon: <Users className="w-5 h-5" />,
      path: '/panitiappdb/pendaftar'
    },
    {
      id: 'diterima',
      label: 'Pendaftar Diterima',
      icon: <UserCheck className="w-5 h-5" />,
      path: '/panitiappdb/pendaftar/diterima'
    },
    {
      id: 'ditolak',
      label: 'Pendaftar Ditolak',
      icon: <UserX className="w-5 h-5" />,
      path: '/panitiappdb/pendaftar/ditolak'
    },
    {
      id: 'statistik',
      label: 'Statistik & Laporan',
      icon: <BarChart3 className="w-5 h-5" />,
      path: '/panitiappdb/statistik'
    }
  ];

  const handleMenuClick = (item: MenuItem) => {
    setActiveMenu(item.id);
    router.push(item.path);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Sidebar - WIDTH SAMA DENGAN CALON SISWA: w-56 (expanded) dan w-20 (collapsed) */}
      <aside
        className={`bg-white border-r border-gray-200 fixed left-0 top-16 bottom-0 overflow-y-auto overflow-x-hidden transition-all duration-300 z-40 ${
          isCollapsed ? 'w-20 hidden lg:block' : 'w-56'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4">
          {/* Close Button (Mobile Only) */}
          {isMobileOpen && (
            <button
              onClick={onClose}
              className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          )}

          {/* Menu Items */}
          <nav className="space-y-2 mt-2 lg:mt-0">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item)}
                className={`w-full flex items-center ${
                  isCollapsed ? 'justify-center' : 'space-x-3'
                } px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                  activeMenu === item.id
                    ? 'bg-gradient-to-r from-green-700 to-green-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                title={isCollapsed ? item.label : ''}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                <span 
                  className={`font-medium text-sm whitespace-nowrap transition-all duration-300 ${
                    isCollapsed 
                      ? 'opacity-0 w-0 overflow-hidden' 
                      : 'opacity-100 w-auto'
                  }`}
                >
                  {item.label}
                </span>

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none">
                    {item.label}
                    <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-800"></div>
                  </div>
                )}
              </button>
            ))}
          </nav>

          {/* Info Card */}
          {!isCollapsed && (
            <div className="mt-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
              <h3 className="font-semibold text-green-800 mb-2 text-sm">Informasi</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Kelola data pendaftaran calon siswa baru dengan sistem yang terorganisir dan efisien.
              </p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;