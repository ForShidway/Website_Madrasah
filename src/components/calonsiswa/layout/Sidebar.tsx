//src/components/calonsiswa/layout/Sidebar.tsx

'use client';

import { Home, Users, UserPlus, FileText, Upload, CheckCircle, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { signOut, useSession } from 'next-auth/react';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

interface SidebarProps {
  activeMenu: string;
  onMenuClick: (menuId: string) => void;
  userName?: string;
  userPhoto?: string;
  status?: 'pending' | 'approved' | 'rejected';
}

const Sidebar = ({ 
  activeMenu, 
  onMenuClick, 
  userName = "Fajar Shidiq",
  userPhoto,
  status = 'pending'
}: SidebarProps) => {
  const router = useRouter();
  const { data: session } = useSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [displayName, setDisplayName] = useState(userName);

  useEffect(() => {
    if (session?.user?.name) {
      setDisplayName(session.user.name);
    }
  }, [session]);
  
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
    onMenuClick(item.id);
    router.push(item.path);
  };

  const getStatusColor = () => {
    switch (status) {
      case 'approved':
        return 'bg-green-500';
      case 'rejected':
        return 'bg-red-500';
      default:
        return 'bg-yellow-500';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'approved':
        return 'Diterima';
      case 'rejected':
        return 'Ditolak';
      default:
        return 'Dalam Proses';
    }
  };

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/login');
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 fixed left-0 top-16 bottom-0 overflow-y-auto">
      <div className="p-4">
        {/* Menu Items */}
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                activeMenu === item.id
                  ? 'bg-green-700 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Status Pendaftaran */}
        <div className="mt-6 bg-green-700 rounded-lg p-4 text-white">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="w-5 h-5" />
            <h3 className="font-semibold">Status Pendaftaran</h3>
          </div>
          <div className={`${getStatusColor()} text-white px-3 py-2 rounded-full text-center text-sm font-semibold`}>
            {getStatusText()}
          </div>
        </div>

        {/* User Profile Card */}
        <div className="mt-6 bg-green-700 rounded-lg p-4 text-white relative">
          <div className="flex items-center space-x-3">
            {userPhoto ? (
              <img 
                src={userPhoto} 
                alt={displayName}
                className="w-12 h-12 rounded-full object-cover border-2 border-white"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center border-2 border-white">
                <span className="text-xl font-bold">
                  {displayName.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <div className="flex-1">
              <div className="font-semibold text-sm">{displayName}</div>
              <div className="text-xs text-green-100">Calon Siswa</div>
            </div>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="text-green-100 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute top-full left-4 right-4 mt-2 bg-white text-gray-700 rounded-lg shadow-lg z-50">
              <button
                onClick={() => {
                  handleLogout();
                  setIsDropdownOpen(false);
                }}
                className="w-full flex items-center space-x-2 px-4 py-3 hover:bg-red-50 rounded-lg transition-colors text-left text-red-600 hover:text-red-700"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;