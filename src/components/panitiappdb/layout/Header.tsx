//src/components/panitiappdb/layout/Header.tsx

'use client';

import { LogOut, User } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';

const Header = () => {
  const { data: session } = useSession();

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/login' });
  };

  return (
    <header className="bg-green-700 text-white shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {/* Logo */}
            <div className="bg-white rounded-lg p-2 flex items-center justify-center w-12 h-12">
              <span className="text-green-700 text-2xl font-bold">🎓</span>
            </div>
            
            {/* Nama Sekolah */}
            <div>
              <h1 className="text-2xl font-bold">MTsS Puncak Alai</h1>
              <p className="text-xs text-green-100">Panitia PPDB - Sistem Pengelolaan Pendaftaran</p>
            </div>
          </div>

          {/* User Info & Logout */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-green-600 px-4 py-2 rounded-lg">
              <User className="w-5 h-5" />
              <span className="font-medium">{session?.user?.name || 'Panitia PPDB'}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;