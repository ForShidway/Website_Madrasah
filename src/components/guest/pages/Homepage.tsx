'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Calendar, ArrowRight, User } from 'lucide-react';
import GaleriKonten from '@/src/components/guest/pages/GaleriKonten';

interface Berita {
  id: number;
  judul: string;
  isiBerita: string;
  gambar: string | null;
  tanggal: string;
}

interface Guru {
  id: number;
  namaLengkap: string;
  mataPelajaran: string;
  foto: string | null;
}

interface TentangData {
  sejarah: string;
  fotoSekolah: string | null;
}

const Homepage = () => {
  const [beritas, setBeritas] = useState<Berita[]>([]);
  const [gurus, setGurus] = useState<Guru[]>([]);
  const [tentang, setTentang] = useState<TentangData | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentGuruIndex, setCurrentGuruIndex] = useState(0);
  const guruContainerRef = useRef<HTMLDivElement>(null);

  // Slider images - ganti dengan gambar sekolah Anda
  const slides = [
    {
      image: '#',
      title: 'Selamat Datang di MTs Puncak Alai',
      subtitle: 'Membangun Generasi Islami yang Cerdas dan Berakhlak Mulia'
    },
    {
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200',
      title: 'Pendidikan Berkualitas',
      subtitle: 'Dengan Tenaga Pengajar Profesional dan Berpengalaman'
    },
    {
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200',
      title: 'Prestasi Membanggakan',
      subtitle: 'Raih Prestasi Bersama Kami'
    }
  ];

  useEffect(() => {
    fetchData();
    
    // Auto slide
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      // Fetch Berita
      const beritaRes = await fetch('/api/berita');
      const beritaData = await beritaRes.json();
      if (beritaData.success) {
        setBeritas(beritaData.data.slice(0, 3)); // Ambil 3 berita terbaru
      }

      // Fetch Guru - coba ambil featured guru dulu
      try {
        const featuredGuruRes = await fetch('/api/guru/featured');
        const featuredGuruData = await featuredGuruRes.json();
        if (featuredGuruData.success && Array.isArray(featuredGuruData.data) && featuredGuruData.data.length > 0) {
          setGurus(featuredGuruData.data);
        } else {
          // Jika tidak ada featured guru, ambil semua
          const guruRes = await fetch('/api/guru');
          const guruData = await guruRes.json();
          if (guruData.success) {
            setGurus(guruData.data.slice(0, 4));
          }
        }
      } catch (error) {
        // Jika API featured tidak ada, ambil semua guru
        const guruRes = await fetch('/api/guru');
        const guruData = await guruRes.json();
        if (guruData.success) {
          setGurus(guruData.data.slice(0, 4));
        }
      }

      // Fetch Tentang Sekolah
      const tentangRes = await fetch('/api/tentang-sekolah');
      const tentangData = await tentangRes.json();
      if (tentangData.success) {
        setTentang(tentangData.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const stripHtml = (html: string) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const scrollGuru = (direction: 'left' | 'right') => {
    if (guruContainerRef.current) {
      const scrollAmount = 300;
      const newScroll = direction === 'left' 
        ? guruContainerRef.current.scrollLeft - scrollAmount
        : guruContainerRef.current.scrollLeft + scrollAmount;
      
      guruContainerRef.current.scrollTo({
        left: newScroll,
        behavior: 'smooth'
      });
    }
  };

  // Variants for animations - made more subtle
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeInOut' } }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeInOut' } }
  };

  const staggerContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className="w-full">
      {/* Slider Section */}
      <div className="relative h-[500px] md:h-[600px] overflow-hidden">
        <AnimatePresence mode="wait">
          {slides.map((slide, index) => (
            index === currentSlide && (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-green-900/25"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-center text-white px-6 max-w-4xl"
                  >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">
                      {slide.title}
                    </h1>
                    <p className="text-xl md:text-2xl mb-8">
                      {slide.subtitle}
                    </p>
                    <Link
                      href="/guest/ppdb"
                      className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg"
                    >
                      Daftar Sekarang
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 text-white p-3 rounded-full transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 text-white p-3 rounded-full transition-all"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slider Dots */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Tentang Sekolah Section */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-white py-16"
      >
        <div className="container mx-auto px-6">
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Gambar Sekolah */}
            <motion.div variants={cardVariants} className="relative">
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                {tentang?.fotoSekolah ? (
                  <img
                    src={tentang.fotoSekolah}
                    alt="MTs Puncak Alai"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                    <span className="text-white text-6xl">🏫</span>
                  </div>
                )}
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-green-200 rounded-2xl -z-10"></div>
            </motion.div>

            {/* Narasi Sekolah */}
            <motion.div variants={cardVariants}>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Tentang <span className="text-green-600">MTs Puncak Alai</span>
              </h2>
              <div className="h-1 w-20 bg-green-600 mb-6"></div>
              
              {tentang?.sejarah ? (
                <div 
                  className="text-gray-700 text-lg leading-relaxed mb-6 prose max-w-none"
                  dangerouslySetInnerHTML={{ 
                    __html: tentang.sejarah.length > 500 
                      ? tentang.sejarah.substring(0, 500) + '...' 
                      : tentang.sejarah 
                  }}
                />
              ) : (
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  MTs Puncak Alai adalah lembaga pendidikan Islam yang berkomitmen untuk membentuk 
                  generasi muda yang cerdas, berakhlak mulia, dan berprestasi. Dengan tenaga pengajar 
                  profesional dan fasilitas memadai, kami siap mencetak siswa-siswi yang unggul.
                </p>
              )}

              <Link
                href="/guest/tentang-sekolah"
                className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-all transform hover:scale-105"
              >
                <span>Selengkapnya</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Berita Pilihan Section */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-green-50 py-16"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Berita Pilihan</h2>
            <p className="text-gray-600 text-lg">Informasi Terkini Seputar MTs Puncak Alai</p>
          </div>

          <motion.div 
            className={`grid gap-8 ${
              beritas.length === 1 
                ? 'grid-cols-1 max-w-md mx-auto' 
                : beritas.length === 2 
                ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto' 
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {beritas.map((berita) => (
              <motion.div
                key={berita.id}
                variants={cardVariants}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <Link href={`/berita/${berita.id}`}>
                  <div className="relative h-56 bg-green-100">
                    {berita.gambar ? (
                      <img
                        src={berita.gambar}
                        alt={berita.judul}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-green-300 text-6xl">📰</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 hover:text-green-600 transition-colors">
                      {berita.judul}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {stripHtml(berita.isiBerita)}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-500">
                        <Calendar className="w-4 h-4 mr-2" />
                        {new Date(berita.tanggal).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </div>
                      <span className="text-green-600 font-semibold hover:underline">
                        Baca →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link
              href="/berita"
              className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-all transform hover:scale-105"
            >
              <span>Lihat Semua Berita</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Galeri Kegiatan Section */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-gray-50 py-16"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Galeri Kegiatan</h2>
            <p className="text-gray-600 text-lg">Dokumentasi Kegiatan dan Prestasi Siswa</p>
          </div>

          <GaleriKonten limit={6} isHomepage={true} />

          <div className="text-center mt-12">
            <Link
              href="/guest/galeri"
              className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-all transform hover:scale-105"
            >
              <span>Lihat Semua Galeri</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Guru Section */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-white py-16"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Tenaga <span className="text-green-600">Kependidikan</span>
            </h2>
            <p className="text-gray-600 text-lg">Guru Profesional dan Berpengalaman</p>
          </div>

          {/* Guru Grid */}
          <motion.div 
            className={`grid gap-6 ${
              gurus.length === 1 
                ? 'grid-cols-1 max-w-xs mx-auto' 
                : gurus.length === 2 
                ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto' 
                : gurus.length === 3
                ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-4xl mx-auto'
                : gurus.length === 4
                ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4 max-w-5xl mx-auto'
                : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
            }`}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {gurus.map((guru) => (
              <motion.div
                key={guru.id}
                variants={cardVariants}
                className="bg-white rounded-xl overflow-hidden shadow hover:shadow-2xl transition-transform transform hover:-translate-y-2"
              >
                <div className="relative h-48 bg-gray-100 flex items-center justify-center">
                  {guru.foto ? (
                    <img
                      src={guru.foto}
                      alt={guru.namaLengkap}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-16 h-16 text-gray-400" />
                    </div>
                  )}
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-base font-semibold text-gray-800 mb-1">
                    {guru.namaLengkap}
                  </h3>
                  <p className="text-sm text-gray-600">{guru.mataPelajaran}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link
              href="/guest/guru"
              className="inline-flex items-center space-x-2 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-semibold px-8 py-3 rounded-lg transition-all"
            >
              <span>Lihat Semua Guru</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Informasi PPDB Section */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-gray-50 py-16"
      >
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Penerimaan Peserta Didik Baru</h2>
            <p className="text-lg mb-6 text-gray-600">
              Bergabunglah bersama kami untuk meraih masa depan yang gemilang dengan pendidikan islami berkualitas
            </p>
            <Link
              href="/guest/ppdb"
              className="inline-block bg-green-600 text-white font-bold px-8 py-3 rounded-lg transition-all hover:bg-green-700 shadow"
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.3s both;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Homepage;