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
      ]
    },
    {
      id: 'akun',
      label: 'Akun',
      icon: <UserCircle className="w-5 h-5" />,
      path: '/admin/akun'
    }
  ];

  

  useEffect(() => {
    const initial: Record<string, boolean> = {};
    menuItems.forEach(item => {
      if (item.subMenu?.some(sub => pathname.startsWith(sub.path))) {
        initial[item.id] = true;
      }
    });
    setOpenMenus(initial);
  }, [pathname]);

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/');
  const hasActiveSubMenu = (subMenu?: SubMenuItem[]) => 
    subMenu?.some(subItem => pathname.startsWith(subItem.path)) || false;

  const handleMenuClick = (menuId: string, path: string, hasSubMenu = false) => {
    if (hasSubMenu) {
      setOpenMenus(prev => ({ ...prev, [menuId]: !prev[menuId] }));
    } else {
      router.push(path);
      onClose?.();
    }
  };

  const handleSubMenuClick = (path: string) => {
    router.push(path);
    onClose?.();
  };

  

  return (
    <aside
      className={`bg-white border-r border-emerald-100 fixed left-0 top-16 bottom-0 overflow-y-auto transition-all duration-300 z-40 ${
        isCollapsed ? 'w-20' : 'w-56'
      } ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
        style={{
        background: 'linear-gradient(180deg, #f0fdf4 0%, #ecfdf5 100%)',
        borderRight: '1px solid #86efac',
      }}

    >
      <div className="p-4">
        {/* Mobile Close Button */}
        {isMobileOpen && (
          <button
            onClick={onClose}
            className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        )}

        <nav className="mt-1 space-y-4">
          {menuItems.map((item) => {
            const active = (isActive(item.path) && !item.subMenu) || hasActiveSubMenu(item.subMenu);

            return (
              <div key={item.id}>
                {/* Main Menu Button */}
                <button
                  onClick={() => handleMenuClick(item.id, item.path, !!item.subMenu)}
                  className={`w-full flex items-center justify-between px-5 py-3.5 rounded-xl transition-all duration-300 group relative ${
                    active
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/20'
                      : 'text-gray-700 hover:bg-emerald-50'
                  }`}
                >
                  {/* Icon + Label Container */}
                  <div className="flex items-center gap-4 flex-1">
                    <span className={`flex-shrink-0 ${active ? 'text-white' : 'text-emerald-600'}`}>
                      {item.icon}
                    </span>

                    {/* Label with smooth slide-in animation */}
                    <span
                      className={`font-medium text-sm whitespace-nowrap transition-all duration-500 ease-in-out ${
                        isCollapsed
                          ? '-translate-x-10 opacity-0'
                          : 'translate-x-0 opacity-100'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>

                  {/* Chevron for submenu */}
                  {item.subMenu && !isCollapsed && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 flex-shrink-0 ${
                        openMenus[item.id] ? 'rotate-180' : ''
                      }`}
                    />
                  )}

                  {/* Tooltip when collapsed */}
                  {isCollapsed && (
                    <div className="absolute left-full ml-3 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-xl z-50 pointer-events-none">
                      {item.label}
                      <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-0 h-0 border-8 border-transparent border-r-gray-900"></div>
                    </div>
                  )}
                </button>

                {/* Submenu */}
                {item.subMenu && openMenus[item.id] && !isCollapsed && (
                  <div className="ml-12 mt-2 space-y-1">
                    {item.subMenu.map((subItem) => (
                      <button
                        key={subItem.id}
                        onClick={() => handleSubMenuClick(subItem.path)}
                        className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors ${
                          pathname.startsWith(subItem.path)
                            ? 'bg-emerald-100 text-emerald-800 font-medium'
                            : 'text-gray-600 hover:bg-emerald-50'
                        }`}
                      >
                        {subItem.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default AdminSidebar;