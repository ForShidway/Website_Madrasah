'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, ChevronDown, GraduationCap, UserRound, School, UserPlus, Images, } from 'lucide-react';

const GuestHeader = () => {
  const pathname = usePathname();
  const [isProfilOpen, setIsProfilOpen] = useState(false);
  const [isDokumentasiOpen, setIsDokumentasiOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Cek apakah path aktif (termasuk sub-path seperti /guest/...)
  const isActive = (paths: string | string[]) => {
    if (typeof paths === 'string') {
      return pathname === paths || pathname.startsWith(paths + '/');
    }
    return paths.some(p => pathname === p || pathname.startsWith(p + '/'));
  };

  return (
    <header className="bg-white text-gray-900 shadow sticky top-0 z-[1001]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Nama Sekolah + Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <Image
              src="/LogoMts.jpeg"
              alt="Logo MTsS Puncak Alai"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-2xl font-bold tracking-tight transition-colors">
              <span className="text-green-600">MTsS</span>
              <span className="ml-2 text-slate-800">Puncak Alai</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <Link
              href="/"
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${pathname === '/'
                ? 'text-green-600 shadow-sm bg-green-50'
                : 'text-gray-800 hover:bg-gray-100'
                }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              Beranda
            </Link>

            {/* Dropdown Profil */}
            <div className="relative">
              <button
                onClick={() => setIsProfilOpen(!isProfilOpen)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${isActive(['/guest/tentang-sekolah', '/guest/visi-misi', '/guest/guru', '/ekstrakurikuler'])
                  ? 'text-green-600 shadow-sm bg-green-50'
                  : 'text-gray-800 hover:bg-gray-100'
                  }`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                Profil
                <ChevronDown className={`w-4 h-4 transition-transform ${isProfilOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProfilOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white rounded-2xl shadow-2xl overflow-hidden border border-green-100">
                  <Link
                    href="/guest/tentang-sekolah"
                    onClick={() => setIsProfilOpen(false)}
                    className="flex items-center gap-3 px-5 py-3.5 text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all"
                  >
                    <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-700" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 4a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2V3a1 1 0 00-1-1h-2a1 1 0 00-1 1v1H6V3a1 1 0 00-1-1H3a1 1 0 00-1 1v1H0z" />
                      </svg>
                    </div>
                    Tentang Sekolah
                  </Link>
                  <Link
                    href="/guest/visi-misi"
                    onClick={() => setIsProfilOpen(false)}
                    className="flex items-center gap-3 px-5 py-3.5 text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all border-t border-gray-100"
                  >
                    <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-700" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.414L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    Visi & Misi
                  </Link>
                  <Link
                    href="/guest/guru"
                    onClick={() => setIsProfilOpen(false)}
                    className="flex items-center gap-3 px-5 py-3.5 text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all border-t border-gray-100"
                  >
                    <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                      <UserRound className="w-5 h-5 text-green-700" strokeWidth={2.2} />
                    </div>
                    <span className="font-medium">Guru & Tenaga Pendidik</span>
                  </Link>
                  <Link
                    href="/ekstrakurikuler"
                    onClick={() => setIsProfilOpen(false)}
                    className="flex items-center gap-3 px-5 py-3.5 text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all border-t border-gray-100"
                  >
                    <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-700" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="font-medium">Ekstrakurikuler</span>
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/berita"
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${isActive('/berita')
                ? 'text-green-600 shadow-sm bg-green-50'
                : 'text-gray-800 hover:bg-gray-100'
                }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h10v2H5V6zm0 4h6v2H5v-2z" clipRule="evenodd" />
              </svg>
              Berita
            </Link>

            {/* Dropdown Dokumentasi */}
            <div className="relative">
              <button
                onClick={() => setIsDokumentasiOpen(!isDokumentasiOpen)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${isActive(['/guest/galeri', '/guest/album-kenangan'])
                  ? 'text-green-600 shadow-sm bg-green-50'
                  : 'text-gray-800 hover:bg-gray-100'
                  }`}
              >
                <Images className="w-5 h-5" />
                Dokumentasi
                <ChevronDown className={`w-4 h-4 transition-transform ${isDokumentasiOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDokumentasiOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white rounded-2xl shadow-2xl overflow-hidden border border-green-100">
                  <Link
                    href="/guest/galeri"
                    onClick={() => setIsDokumentasiOpen(false)}
                    className="flex items-center gap-3 px-5 py-3.5 text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all"
                  >
                    <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                      <Images className="w-5 h-5 text-green-700" />
                    </div>
                    <span className="font-medium">Galeri Kegiatan</span>
                  </Link>
                  <Link
                    href="/guest/album-kenangan"
                    onClick={() => setIsDokumentasiOpen(false)}
                    className="flex items-center gap-3 px-5 py-3.5 text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all border-t border-gray-100"
                  >
                    <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-700" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4z" />
                        <path fillRule="evenodd" d="M3 8h14v7a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm5 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="font-medium">Album Kenangan</span>
                  </Link>
                  <Link
                    href="/guest/dokumen"
                    onClick={() => setIsDokumentasiOpen(false)}
                    className="flex items-center gap-3 px-5 py-3.5 text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all border-t border-gray-100"
                  >
                    <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-700" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="font-medium">Dokumen</span>
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/guest/ppdb"
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${isActive('/guest/ppdb')
                ? 'text-green-600 shadow-sm bg-green-50'
                : 'text-gray-800 hover:bg-gray-100'
                }`}
            >
              <GraduationCap className="w-5 h-5" />
              PPDB
            </Link>
          </nav>

          {/* Login Button */}
          <div className="hidden lg:block">
            <Link
              href="/login"
              className="flex items-center gap-2 bg-green-600 text-white font-semibold px-6 py-2.5 rounded-full hover:bg-green-700 hover:shadow-lg transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200 mt-3 pt-4 bg-white">
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-green-500 hover:bg-opacity-30" onClick={() => setIsMobileMenuOpen(false)}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
                Beranda
              </Link>

              <div className="space-y-1">
                <button
                  onClick={() => setIsProfilOpen(!isProfilOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    Profil
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isProfilOpen ? 'rotate-180' : ''}`} />
                </button>
                {isProfilOpen && (
                  <div className="pl-12 space-y-1">
                    <Link href="/guest/tentang-sekolah" className="block py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Tentang Sekolah</Link>
                    <Link href="/guest/visi-misi" className="block py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Visi & Misi</Link>
                    <Link href="/guest/guru" className="block py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Guru</Link>
                    <Link href="/ekstrakurikuler" className="block py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Ekstrakurikuler</Link>
                  </div>
                )}
              </div>

              <Link href="/berita" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-green-500 hover:bg-opacity-30" onClick={() => setIsMobileMenuOpen(false)}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h10v2H5V6zm0 4h6v2H5v-2z" clipRule="evenodd" /></svg>
                Berita
              </Link>

              <div className="space-y-1">
                <button
                  onClick={() => setIsDokumentasiOpen(!isDokumentasiOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <Images className="w-5 h-5" />
                    Dokumentasi
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isDokumentasiOpen ? 'rotate-180' : ''}`} />
                </button>
                {isDokumentasiOpen && (
                  <div className="pl-12 space-y-1">
                    <Link href="/guest/galeri" className="block py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Galeri Kegiatan</Link>
                    <Link href="/guest/album-kenangan" className="block py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Album Kenangan</Link>
                    <Link href="/guest/dokumen" className="block py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Dokumen</Link>
                  </div>
                )}
              </div>

              <Link href="/guest/ppdb" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-green-500 hover:bg-opacity-30" onClick={() => setIsMobileMenuOpen(false)}>
                <GraduationCap className="w-5 h-5" />
                PPDB
              </Link>

              <Link
                href="/login"
                className="mt-4 mx-4 bg-green-600 text-white font-semibold px-6 py-3 rounded-full text-center hover:bg-green-700 transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default GuestHeader;
