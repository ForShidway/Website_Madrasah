'use client';

import { Menu, Bell } from 'lucide-react';

interface AdminHeaderProps {
  onToggleSidebar?: () => void;
}

const AdminHeader = ({ onToggleSidebar }: AdminHeaderProps) => {
  return (
    <header className="bg-green-700 text-white shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left Side */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onToggleSidebar}
              className="lg:hidden text-white hover:bg-green-600 p-2 rounded"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="bg-white rounded-lg p-2 flex items-center justify-center w-10 h-10">
                <span className="text-green-700 text-xl font-bold">🎓</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">MTsS Puncak Alai</h1>
                <p className="text-xs text-green-100">Admin Dashboard</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <button className="relative text-white hover:bg-green-600 p-2 rounded">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* User Info */}
            <div className="hidden md:flex items-center space-x-2 bg-green-600 px-3 py-2 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-sm font-bold">A</span>
              </div>
              <span className="text-sm font-medium">Admin</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;