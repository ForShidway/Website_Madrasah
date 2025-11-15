// src/components/panitiappdb/layout/Footer.tsx

'use client';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-green-800 text-white py-4 mt-auto">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          <p className="text-sm">
            © {currentYear} MTsS Puncak Alai. Hak Cipta Dilindungi.
          </p>
          <p className="text-xs text-green-100">
            Sistem Informasi Panitia PPDB v1.0
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;