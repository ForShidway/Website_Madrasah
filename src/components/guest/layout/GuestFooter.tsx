'use client';

import Link from 'next/link';

const GuestFooter = () => {
  return (
    <footer className="bg-green-800 text-white mt-auto">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Kolom 1 - Tentang */}
          <div>
            <h3 className="text-xl font-bold mb-4">MTsS Puncak Alai</h3>
            <p className="text-green-100 text-sm leading-relaxed">
              Madrasah Tsanawiyah Swasta Puncak Alai berkomitmen memberikan 
              pendidikan berkualitas dengan nilai-nilai islami.
            </p>
            <div className="mt-4 flex space-x-3">
              <a href="#" className="bg-green-700 hover:bg-green-600 p-2 rounded-full transition-colors">
                <span className="text-xl">📘</span>
              </a>
              <a href="#" className="bg-green-700 hover:bg-green-600 p-2 rounded-full transition-colors">
                <span className="text-xl">📷</span>
              </a>
              <a href="#" className="bg-green-700 hover:bg-green-600 p-2 rounded-full transition-colors">
                <span className="text-xl">▶️</span>
              </a>
            </div>
          </div>

          {/* Kolom 2 - Link Cepat */}
          <div>
            <h3 className="text-xl font-bold mb-4">Link Cepat</h3>
            <ul className="space-y-2 text-green-100">
              <li>
                <Link href="/profil" className="hover:text-white transition-colors">
                  → Profil Sekolah
                </Link>
              </li>
              <li>
                <Link href="/berita" className="hover:text-white transition-colors">
                  → Berita & Pengumuman
                </Link>
              </li>
              <li>
                <Link href="/ppdb" className="hover:text-white transition-colors">
                  → Pendaftaran PPDB
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-white transition-colors">
                  → Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3 - Kontak */}
          <div>
            <h3 className="text-xl font-bold mb-4">Hubungi Kami</h3>
            <ul className="space-y-3 text-green-100 text-sm">
              <li className="flex items-start space-x-2">
                <span>📍</span>
                <span>Jl. Raya Puncak Alai, Kec. Kuranji, Kota Padang, Sumatera Barat</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📞</span>
                <span>(0751) 1234567</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>✉️</span>
                <span>info@mtsspuncakalai.sch.id</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>⏰</span>
                <span>Senin - Jumat: 07:00 - 16:00 WIB</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-green-700 mt-8 pt-6 text-center text-green-100 text-sm">
          <p>© 2023 MTsS Puncak Alai. Hak Cipta Dilindungi.</p>
          <p className="mt-1">Developed with ❤️ by IT Team</p>
        </div>
      </div>
    </footer>
  );
};

export default GuestFooter;