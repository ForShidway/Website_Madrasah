'use client';

const AdminFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 text-gray-800 py-5 border-t border-gray-300 shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between text-sm">
          <div className="text-center md:text-left">
            <p className="font-semibold text-gray-600">
              © {year} <span className="font-bold text-slate-800">MTsS Puncak Alai</span>. Hak Cipta Dilindungi.
            </p>
          </div>
          <div className="mt-3 md:mt-0 text-center md:text-right">
            <p className="text-gray-500 text-xs opacity-90">
              Admin Dashboard • Sistem Informasi Sekolah Terpadu
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AdminFooter;