// src/components/calonsiswa/layout/Sidebar.tsx
'use client';

import { useState, useEffect } from 'react';
import { Home, Users, UserPlus, FileText, Upload, X } from 'lucide-react';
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
    const currentPath = pathname.split('/').pop();
    if (currentPath) {
      setActiveMenu(currentPath);
    }
  }, [pathname]);
  
  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Selamat Datang',
      icon: <Home className="w-5 h-5" />,
      path: '/calonsiswa/dashboard'
    },
    {
      id: 'data-siswa',
      label: 'Data Siswa',
      icon: <Users className="w-5 h-5" />,
      path: '/calonsiswa/data-siswa'
    },
    {
      id: 'data-orang-tua',
      label: 'Data Orang Tua',
      icon: <UserPlus className="w-5 h-5" />,
      path: '/calonsiswa/data-orang-tua'
    },
    {
      id: 'data-tambahan',
      label: 'Data Tambahan',
      icon: <FileText className="w-5 h-5" />,
      path: '/calonsiswa/data-tambahan'
    },
    {
      id: 'dokumen',
      label: 'Dokumen',
      icon: <Upload className="w-5 h-5" />,
      path: '/calonsiswa/dokumen'
    }
  ];

  const handleMenuClick = (item: MenuItem) => {
    setActiveMenu(item.id);
    router.push(item.path);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Sidebar */}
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

          {/* Help Section */}
          {!isCollapsed && (
            <div className="mt-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">?</span>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm">Butuh Bantuan?</h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Jika mengalami kesulitan dalam pengisian formulir, hubungi panitia PPDB.
              </p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;