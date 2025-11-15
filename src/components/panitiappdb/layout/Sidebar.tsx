// src/components/panitiappdb/layout/Sidebar.tsx

'use client';

import { Home, Users, UserCheck, UserX, BarChart3 } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  
  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <Home className="w-5 h-5" />,
      path: '/panitiappdb/dashboard'
    },
    {
      id: 'semua-pendaftar',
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

  const handleMenuClick = (path: string) => {
    router.push(path);
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 fixed left-0 top-16 bottom-0 overflow-y-auto">
      <div className="p-4">
        {/* Menu Items */}
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item.path)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                pathname === item.path
                  ? 'bg-green-700 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Info Card */}
        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="font-semibold text-green-800 mb-2">Informasi</h3>
          <p className="text-sm text-gray-600">
            Kelola data pendaftaran calon siswa baru dengan sistem yang terorganisir dan efisien.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;