//src/components/panitiappdb/layout/Header.tsx
// src/components/panitiappdb/layout/Header.tsx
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
  const [displayName, setDisplayName] = useState('Panitia PPDB');

  useEffect(() => {
    if (session?.user?.name) {
      setDisplayName(session.user.name);
    }
  }, [session]);

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/login');
  };

  return (
    <header className="bg-gradient-to-r from-green-700 to-green-600 text-white shadow-lg fixed top-0 left-0 right-0 z-50 h-16">
      <div className="h-full px-4 sm:px-6 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          {/* Hamburger Button */}
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg hover:bg-green-600/50 transition-colors"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* School Name */}
          <div>
            <h1 className="text-xl font-bold leading-tight">MTsS Puncak Alai</h1>
            <p className="text-xs text-green-100 hidden sm:block">Panitia PPDB - Sistem Pengelolaan Pendaftaran</p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-3">
          {/* Notification Bell */}
          <button className="relative p-2 rounded-lg hover:bg-green-600/50 transition-colors hidden md:block">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full"></span>
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg transition-colors"
            >
              {session?.user?.image ? (
                <img
                  src={session.user.image}
                  alt={displayName}
                  className="w-8 h-8 rounded-full border-2 border-white/50 object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center border-2 border-white/50">
                  <span className="text-sm font-bold">
                    {displayName.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <span className="hidden md:block text-sm font-medium max-w-[120px] truncate">
                {displayName}
              </span>
              <ChevronDown className={`w-4 h-4 hidden md:block transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <>
                {/* Overlay */}
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsDropdownOpen(false)}
                ></div>

                {/* Dropdown Content */}
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-50 py-2 border border-gray-200">
                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-gray-200">
                    <p className="text-sm font-semibold text-gray-900">{displayName}</p>
                    <p className="text-xs text-gray-500 truncate">{session?.user?.email}</p>
                    <span className="inline-block mt-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      Panitia PPDB
                    </span>
                  </div>

                  {/* Menu Items */}
                  <button
                    onClick={() => {
                      router.push('/panitiappdb/profil');
                      setIsDropdownOpen(false);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-green-50 transition-colors"
                  >
                    <UserIcon className="w-4 h-4 text-gray-600" />
                    <span>Profil Saya</span>
                  </button>

                  <div className="border-t border-gray-100 my-1"></div>

                  <button
                    onClick={() => {
                      handleLogout();
                      setIsDropdownOpen(false);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4 text-gray-600" />
                    <span>Keluar</span>
                  </button>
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