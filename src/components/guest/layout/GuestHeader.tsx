'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const GuestHeader = () => {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(path);
  };

  return (
    <header className="bg-green-700 text-white shadow-lg">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo & Nama Sekolah */}
          <Link href="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
            <div className="bg-white rounded p-1.5 flex items-center justify-center w-10 h-10">
              <span className="text-green-700 text-2xl">🎓</span>
            </div>
            <span className="text-xl font-bold">MTsS Puncak Alai</span>
          </Link>

          {/* Navigation Menu - Desktop */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link
              href="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded transition-colors ${
                isActive('/') && pathname === '/'
                  ? 'bg-green-600' 
                  : 'hover:bg-green-600'
              }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              <span className="font-medium">Home</span>
            </Link>

            <Link
              href="/profil"
              className={`flex items-center space-x-2 px-4 py-2 rounded transition-colors ${
                isActive('/profil')
                  ? 'bg-green-600' 
                  : 'hover:bg-green-600'
              }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">Profil</span>
            </Link>

            <Link
              href="/berita"
              className={`flex items-center space-x-2 px-4 py-2 rounded transition-colors ${
                isActive('/berita')
                  ? 'bg-green-600' 
                  : 'hover:bg-green-600'
              }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" />
                <path d="M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z" />
              </svg>
              <span className="font-medium">Berita</span>
            </Link>

            <Link
              href="/ppdb"
              className={`flex items-center space-x-2 px-4 py-2 rounded transition-colors ${
                isActive('/ppdb')
                  ? 'bg-green-600' 
                  : 'hover:bg-green-600'
              }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">PPDB</span>
            </Link>
          </nav>

          {/* Login Button */}
          <Link
            href="/login"
            className="flex items-center space-x-2 bg-transparent border-2 border-white text-white font-medium px-5 py-1.5 rounded-full hover:bg-white hover:text-green-700 transition-all"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            <span>Login</span>
          </Link>
        </div>

        {/* Mobile Menu */}
        <nav className="md:hidden mt-3 flex flex-wrap gap-2">
          <Link
            href="/"
            className={`text-sm px-3 py-1.5 rounded flex items-center space-x-1 ${
              isActive('/') && pathname === '/' ? 'bg-green-600' : 'bg-green-800 hover:bg-green-600'
            }`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span>Home</span>
          </Link>
          
          <Link
            href="/profil"
            className={`text-sm px-3 py-1.5 rounded flex items-center space-x-1 ${
              isActive('/profil') ? 'bg-green-600' : 'bg-green-800 hover:bg-green-600'
            }`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            <span>Profil</span>
          </Link>
          
          <Link
            href="/berita"
            className={`text-sm px-3 py-1.5 rounded flex items-center space-x-1 ${
              isActive('/berita') ? 'bg-green-600' : 'bg-green-800 hover:bg-green-600'
            }`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" />
            </svg>
            <span>Berita</span>
          </Link>
          
          <Link
            href="/ppdb"
            className={`text-sm px-3 py-1.5 rounded flex items-center space-x-1 ${
              isActive('/ppdb') ? 'bg-green-600' : 'bg-green-800 hover:bg-green-600'
            }`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
            </svg>
            <span>PPDB</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default GuestHeader;