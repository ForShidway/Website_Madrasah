'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  ArrowRight,
  User,
  GraduationCap,
  Sparkles,
  Users,
  Award,
  School,
  BellRing,
} from 'lucide-react';

interface Berita { id: number; judul: string; isiBerita: string; gambar: string | null; tanggal: string; }
interface Guru { id: number; namaLengkap: string; mataPelajaran: string; foto: string | null; }
interface TentangData { sejarah: string; fotoSekolah: string | null; }

const Homepage = () => {
  const [beritas, setBeritas] = useState<Berita[]>([]);
  const [gurus, setGurus] = useState<Guru[]>([]);
  const [tentang, setTentang] = useState<TentangData | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const guruContainerRef = useRef<HTMLDivElement>(null);

  const slides = [
    { title: 'Selamat Datang di MTsS Puncak Alai', subtitle: 'Membentuk Generasi Qur\'ani yang Cerdas & Berakhlak Mulia', gradient: 'from-emerald-600 to-teal-700' },
    { title: 'Pendidikan Islami Berkualitas', subtitle: 'Kurikulum Terpadu • Guru Profesional • Fasilitas Modern', gradient: 'from-green-600 to-emerald-600' },
    { title: 'Raih Prestasi Bersama Kami', subtitle: 'Juara Olipiade • Lulusan 100% • Siap Masuk PTN Favorit', gradient: 'from-teal-600 to-cyan-700' },
  ];

  useEffect(() => {
    fetchData();
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [beritaRes, guruRes, tentangRes] = await Promise.all([
        fetch('/api/berita'), fetch('/api/guru'), fetch('/api/tentang-sekolah')
      ]);
      const [beritaData, guruData, tentangData] = await Promise.all([
        beritaRes.json(), guruRes.json(), tentangRes.json()
      ]);

      if (beritaData.success) setBeritas(beritaData.data.slice(0, 6));
      if (guruData.success) setGurus(guruData.data);
      if (tentangData.success) setTentang(tentangData.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const stripHtml = (html: string) => {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
  };

  const scrollGuru = (direction: 'left' | 'right') => {
    if (guruContainerRef.current) {
      const scrollAmount = 320;
      guruContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 overflow-x-hidden">
      {/* HERO SLIDER - SUPER PREMIUM */}
      <section className="relative h-screen overflow-hidden">
        {slides.map((slide, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: i === currentSlide ? 1 : 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} opacity-90`} />
            <div className="absolute inset-0 bg-black opacity-40" />
            
            <div className="relative h-full flex items-center justify-center px-6">
              <div className="text-center text-white max-w-5xl">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3 mb-8"
                >
                  <Sparkles className="w-6 h-6 text-yellow-300" />
                  <span className="font-semibold tracking-wider">PPDB TAHUN AJARAN 2025/2026</span>
                </motion.div>

                <motion.h1
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight"
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-xl md:text-3xl text-green-100 mb-10 max-w-3xl mx-auto"
                >
                  {slide.subtitle}
                </motion.p>

                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="flex flex-col sm:flex-row gap-6 justify-center"
                >
                  <Link href="/ppdb">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="group px-12 py-6 bg-white text-emerald-600 font-bold text-xl rounded-2xl shadow-2xl flex items-center gap-4 hover:shadow-green-300/50 transition-all"
                    >
                      <GraduationCap className="w-8 h-8" />
                      Daftar PPDB Sekarang
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </motion.button>
                  </Link>
                  <Link href="/login">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-12 py-6 bg-white/20 backdrop-blur-md border-2 border-white text-white font-bold text-xl rounded-2xl hover:bg-white hover:text-emerald-600 transition-all"
                    >
                      Login Akun
                    </motion.button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Controls */}
        <button onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)} className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/40 p-4 rounded-full transition-all">
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>
        <button onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)} className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/40 p-4 rounded-full transition-all">
          <ChevronRight className="w-8 h-8 text-white" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`transition-all duration-300 ${i === currentSlide ? 'w-12 h-3 bg-white' : 'w-3 h-3 bg-white/50'} rounded-full`}
            />
          ))}
        </div>

        {/* Wave Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-32 lg:h-48">
            <path d="M0 150L60 130C120 110 240 70 360 50C480 30 600 30 720 40C840 50 960 70 1080 80C1200 90 1320 90 1380 90L1440 90V150H0Z" fill="#f0fdf4"/>
          </svg>
        </div>
      </section>

      {/* TENTANG SEKOLAH */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  {tentang?.fotoSekolah ? (
                    <img src={tentang.fotoSekolah} alt="MTsS Puncak Alai" className="w-full h-96 object-cover" />
                  ) : (
                    <div className="bg-gradient-to-br from-emerald-500 to-teal-600 h-96 flex items-center justify-center">
                      <School className="w-32 h-32 text-white" />
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-emerald-200 rounded-3xl -z-10"></div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-5xl font-bold text-gray-900 mb-6">
                Tentang <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">MTsS Puncak Alai</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {tentang?.sejarah ? stripHtml(tentang.sejarah).substring(0, 400) + '...' : 'MTsS Puncak Alai adalah lembaga pendidikan Islam yang berkomitmen membentuk generasi Qur\'ani yang cerdas, berakhlak mulia, dan berprestasi tinggi.'}
              </p>
              <Link href="/profil" className="mt-8 inline-flex items-center gap-3 text-emerald-600 font-bold text-lg hover:gap-5 transition-all">
                Baca Selengkapnya <ArrowRight className="w-6 h-6" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BERITA */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Berita & Pengumuman</h2>
            <p className="text-xl text-gray-600">Informasi terbaru seputar sekolah kami</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beritas.map((berita, i) => (
              <motion.div
                key={berita.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Link href={`/berita/${berita.id}`} className="block bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden h-full">
                  <div className="h-56 bg-gradient-to-br from-emerald-100 to-teal-100 relative overflow-hidden">
                    {berita.gambar ? (
                      <img src={berita.gambar} alt={berita.judul} className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <BellRing className="w-20 h-20 text-emerald-400" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{berita.judul}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{stripHtml(berita.isiBerita)}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-emerald-600 font-medium flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(berita.tanggal).toLocaleDateString('id-ID')}
                      </span>
                      <span className="text-emerald-600 font-bold">Baca →</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GURU & CTA FINAL - sama seperti PPDB */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl font-bold mb-6">
            Siap Menjadi Bagian dari <span className="text-emerald-600">Keluarga Besar Kami?</span>
          </motion.h2>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
            <Link href="/ppdb">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="px-16 py-8 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-2xl rounded-3xl shadow-2xl hover:shadow-emerald-500/50 flex items-center gap-4 mx-auto"
              >
                <GraduationCap className="w-10 h-10" />
                DAFTAR PPDB SEKARANG
                <ArrowRight className="w-10 h-10" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="bg-gray-950 text-gray-400 py-12">
        <div className="text-center">
          <p>© 2025 MTsS Puncak Alai - Tanah Datar, Sumatera Barat</p>
          <p className="text-emerald-400 font-medium mt-2">Generasi Qur'ani • Berprestasi • Berakhlak Mulia</p>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;