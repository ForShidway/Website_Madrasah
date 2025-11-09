'use client';

import { 
  LayoutDashboard, 
  School, 
  Newspaper, 
  Users, 
  UserPlus, 
  UserCircle,
  ChevronDown,
  LogOut
} from 'lucide-react';
import { ReactNode, useState } from 'react';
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
  activeMenu?: string;
  onMenuClick?: (menuId: string) => void;
}

const AdminSidebar = ({ 
  activeMenu: propActiveMenu, 
  onMenuClick
}: AdminSidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [ppdbOpen, setPpdbOpen] = useState(false);

  // Determine active menu from pathname if not provided
  const activeMenu = propActiveMenu || pathname;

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
      path: '/admin/profil-sekolah'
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
        {
          id: 'ppdb-pendaftar',
          label: 'Data Pendaftar',
          path: '/admin/ppdb/pendaftar'
        },
        {
          id: 'ppdb-diterima',
          label: 'Siswa Diterima',
          path: '/admin/ppdb/diterima'
        },
        {
          id: 'ppdb-ditolak',
          label: 'Siswa Ditolak',
          path: '/admin/ppdb/ditolak'
        },
        {
          id: 'ppdb-pengaturan',
          label: 'Pengaturan PPDB',
          path: '/admin/ppdb/pengaturan'
        }
      ]
    },
    {
      id: 'akun',
      label: 'Akun',
      icon: <UserCircle className="w-5 h-5" />,
      path: '/admin/akun'
    }
  ];

  const handleMenuClick = (menuId: string, path: string, hasSubMenu?: boolean) => {
    // If menu has submenu, toggle it
    if (hasSubMenu) {
      setPpdbOpen(!ppdbOpen);
      return;
    }

    // Navigate to the path
    router.push(path);

    // Call optional callback
    if (onMenuClick) {
      onMenuClick(menuId);
    }
  };

  const handleSubMenuClick = (menuId: string, path: string) => {
    router.push(path);
    
    if (onMenuClick) {
      onMenuClick(menuId);
    }
  };

  const handleLogout = () => {
    // Implement logout logic here
    console.log('Logout');
    router.push('/login');
  };

  // Check if current path is active
  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(path);
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 fixed left-0 top-16 bottom-0 overflow-y-auto">
      <div className="p-4">
        {/* Menu Items */}
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => handleMenuClick(item.id, item.path, !!item.subMenu)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                  isActive(item.path)
                    ? 'bg-green-700 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.subMenu && (
                  <ChevronDown 
                    className={`w-4 h-4 transition-transform ${
                      ppdbOpen && item.id === 'ppdb' ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </button>

              {/* Sub Menu */}
              {item.subMenu && ppdbOpen && item.id === 'ppdb' && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.subMenu.map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => handleSubMenuClick(subItem.id, subItem.path)}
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

        {/* Logout Button */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;