'use client';

import { useState, useEffect } from 'react';
import { Menu, Bell, ChevronDown, LogOut, User as UserIcon } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  onToggleSidebar: () => void;
}

const Header = ({ onToggleSidebar }: HeaderProps) => {
  const router = useRouter();
  const { data: session } = useSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [displayName, setDisplayName] = useState('Panitia');

  useEffect(() => {
    if (session?.user?.name) setDisplayName(session.user.name);
  }, [session]);

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' });
  };

  return (
    <header className="bg-green-700 text-white shadow-lg fixed top-0 left-0 right-0 z-50 h-16 border-b border-green-800">
      <div className="h-full px-5 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-5">
          <button
            onClick={onToggleSidebar}
            className="p-2.5 rounded-xl hover:bg-green-600 transition-all duration-200"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              <span className="text-gray-100">MTsS</span>
              <span className="ml-2">Puncak Alai</span>
            </h1>
            <p className="text-xs text-gray-200 hidden sm:block">Panitia PPDB Dashboard</p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* User Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-green-600 transition-all duration-200"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center text-gray-900 font-bold text-sm ring-2 ring-gray-300">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold">{displayName}</p>
                <p className="text-xs text-gray-200">Panitia PPDB</p>
              </div>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)} />
                <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-2xl overflow-hidden z-50 border border-gray-200">
                  <div className="p-4 bg-gradient-to-r from-green-700 to-green-600 text-white">
                    <p className="font-bold text-base">{displayName}</p>
                    <p className="text-xs opacity-90 truncate">{session?.user?.email}</p>
                  </div>
                  <div className="p-3 space-y-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-50 flex items-center gap-3 text-red-600 font-medium transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Keluar</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;