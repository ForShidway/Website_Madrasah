'use client';

import Link from 'next/link';

const GuestFooter = () => {
  return (
    <footer className="bg-slate-900 text-white mt-auto">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Kolom 1 - Tentang */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-green-400">MTsS</span>
              <span className="ml-2 text-white">Puncak Alai</span>
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Madrasah Tsanawiyah Swasta Puncak Alai berkomitmen memberikan
              pendidikan berkualitas dengan nilai-nilai islami.
            </p>
          </div>

          {/* Kolom 2 - Link Cepat */}
          <div>
            <h3 className="text-xl font-bold mb-4">Link Cepat</h3>
            <ul className="space-y-2 text-slate-300">
              <li>
                <Link href="/guest/tentang-sekolah" className="hover:text-white transition-colors">
                  → Tentang Sekolah
                </Link>
              </li>
              <li>
                <Link href="/berita" className="hover:text-white transition-colors">
                  → Berita & Pengumuman
                </Link>
              </li>
              <li>
                <Link href="/guest/ppdb" className="hover:text-white transition-colors">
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
            <h3 className="text-xl font-bold mb-4">Kontak</h3>
            <ul className="space-y-3 text-slate-300 text-sm">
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
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} MTsS Puncak Alai. Hak Cipta Dilindungi.</p>
          <p className="mt-1">Developed with ❤️ by IT Team</p>
        </div>
      </div>
    </footer>
  );
};

export default GuestFooter;
