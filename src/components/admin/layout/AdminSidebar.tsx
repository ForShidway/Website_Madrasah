// src/components/admin/layout/AdminSidebar.tsx
'use client';

import { useState, useEffect, ReactNode } from 'react';
import { 
  LayoutDashboard, 
  School, 
  Newspaper, 
  Users, 
  UserPlus, 
  UserCircle,
  ChevronDown,
  X
} from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

interface MenuItem {
  id: string;
  label: string;
  icon: ReactNode;
  path: string;
  subMenu?: SubMenuItem[];
}

interface SubMenuItem {
  id: string;
  label: string;
  path: string;
}

interface AdminSidebarProps {
  isCollapsed?: boolean;
  isMobileOpen?: boolean;
  onClose?: () => void;
}

const AdminSidebar = ({ 
  isCollapsed = false,
  isMobileOpen = false,
  onClose
}: AdminSidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-5 h-5" />,
      path: '/admin/dashboard'
    },
    {
      id: 'profil-sekolah',
      label: 'Profil Sekolah',
      icon: <School className="w-5 h-5" />,
      path: '/admin/profil-sekolah',
      subMenu: [
        { id: 'tentang-sekolah', label: 'Sekolah', path: '/admin/tentang-sekolah' },
        { id: 'visi-misi', label: 'Visi Misi', path: '/admin/visi-misi' },
        { id: 'struktur-organisasi', label: 'Struktur Organisasi', path: '/admin/profil-sekolah/struktur-organisasi' },
        { id: 'fasilitas', label: 'Fasilitas', path: '/admin/profil-sekolah/fasilitas' }
      ]
    },
    {
      id: 'berita',
      label: 'Berita',
      icon: <Newspaper className="w-5 h-5" />,
      path: '/admin/berita'
    },
    {
      id: 'guru',
      label: 'Guru',
      icon: <Users className="w-5 h-5" />,
      path: '/admin/guru'
    },
    {
      id: 'ppdb',
      label: 'PPDB',
      icon: <UserPlus className="w-5 h-5" />,
      path: '/admin/ppdb',
      subMenu: [
        { id: 'ppdb-pendaftar', label: 'Data Pendaftar', path: '/admin/ppdb/pendaftar' },
        { id: 'ppdb-diterima', label: 'Siswa Diterima', path: '/admin/ppdb/diterima' },
        { id: 'ppdb-ditolak', label: 'Siswa Ditolak', path: '/admin/ppdb/ditolak' },
        { id: 'ppdb-pengaturan', label: 'Pengaturan PPDB', path: '/admin/ppdb/pengaturan' }
      ]
    },
    {
      id: 'akun',
      label: 'Akun',
      icon: <UserCircle className="w-5 h-5" />,
      path: '/admin/akun'
    }
  ];

  // Initialize open menus based on current path
  useEffect(() => {
    const initialOpenMenus: Record<string, boolean> = {};
    menuItems.forEach(item => {
      if (item.subMenu && item.subMenu.some(subItem => pathname.startsWith(subItem.path))) {
        initialOpenMenus[item.id] = true;
      }
    });
    setOpenMenus(initialOpenMenus);
  }, [pathname]);

  const handleMenuClick = (menuId: string, path: string, hasSubMenu?: boolean) => {
    if (hasSubMenu) {
      setOpenMenus(prev => ({ ...prev, [menuId]: !prev[menuId] }));
      return;
    }
    router.push(path);
    if (onClose) onClose();
  };

  const handleSubMenuClick = (path: string) => {
    router.push(path);
    if (onClose) onClose();
  };

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/');
  const hasActiveSubMenu = (subMenu?: SubMenuItem[]) => 
    subMenu?.some(subItem => pathname.startsWith(subItem.path)) || false;

  return (
    <aside
      className={`bg-white border-r border-gray-200 fixed left-0 top-14 bottom-0 overflow-y-auto overflow-x-hidden transition-all duration-300 z-40 ${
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
        <nav className="space-y-1 mt-2 lg:mt-0">
          {menuItems.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => handleMenuClick(item.id, item.path, !!item.subMenu)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                  (isActive(item.path) && !item.subMenu) || hasActiveSubMenu(item.subMenu)
                    ? 'bg-gradient-to-r from-green-700 to-green-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className={`flex items-center ${isCollapsed ? 'justify-center w-full' : 'space-x-3'}`}>
                  <span className="flex-shrink-0">{item.icon}</span>
                  <span 
                    className={`font-medium text-sm whitespace-nowrap transition-all duration-300 ${
                      isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100 w-auto'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                {item.subMenu && !isCollapsed && (
                  <ChevronDown 
                    className={`w-4 h-4 transition-transform flex-shrink-0 ${
                      openMenus[item.id] ? 'rotate-180' : ''
                    }`}
                  />
                )}

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none">
                    {item.label}
                    <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-800"></div>
                  </div>
                )}
              </button>

              {/* Sub Menu */}
              {item.subMenu && openMenus[item.id] && !isCollapsed && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.subMenu.map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => handleSubMenuClick(subItem.path)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all text-sm ${
                        isActive(subItem.path)
                          ? 'bg-green-100 text-green-800 font-medium'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {subItem.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default AdminSidebar;