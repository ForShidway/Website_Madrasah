'use client';

const AdminFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 text-white py-5 border-t border-emerald-900 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between text-sm">
          <div className="text-center md:text-left">
            <p className="font-semibold">
              © {year} <span className="font-bold text-emerald-200">MTsS Puncak Alai</span>. Hak Cipta Dilindungi.
            </p>
          </div>
          <div className="mt-3 md:mt-0 text-center md:text-right">
            <p className="text-emerald-100 text-xs opacity-90">
              Admin Dashboard • Sistem Informasi Sekolah Terpadu
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AdminFooter;