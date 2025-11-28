// src/components/admin/layout/AdminFooter.tsx
'use client';

const AdminFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-green-800 to-green-700 text-white py-4 mt-auto border-t border-green-600">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm">
              © {currentYear} MTsS Puncak Alai. Hak Cipta Dilindungi.
            </p>
          </div>

          {/* Additional Info */}
          <div className="text-center md:text-right">
            <p className="text-xs text-green-100">
              Admin Dashboard - Sistem Manajemen Sekolah
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AdminFooter;