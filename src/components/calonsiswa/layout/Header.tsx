//src/components/calonsiswa/layout/Header.tsx

'use client';

const Header = () => {
  return (
    <header className="bg-green-700 text-white shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center space-x-3">
          {/* Logo */}
          <div className="bg-white rounded-lg p-2 flex items-center justify-center w-12 h-12">
            <span className="text-green-700 text-2xl font-bold">🎓</span>
          </div>
          
          {/* Nama Sekolah */}
          <div>
            <h1 className="text-2xl font-bold">MTsS Puncak Alai</h1>
            <p className="text-xs text-green-100">Sistem Pendaftaran Calon Siswa</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;