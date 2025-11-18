'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Calendar, ArrowRight, User } from 'lucide-react';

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
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200',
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

      // Fetch Guru
      const guruRes = await fetch('/api/guru');
      const guruData = await guruRes.json();
      if (guruData.success) {
        setGurus(guruData.data);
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

  return (
    <div className="w-full">
      {/* Slider Section */}
      <div className="relative h-[500px] md:h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white px-6 max-w-4xl">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-8 animate-fade-in-delay">
                  {slide.subtitle}
                </p>
                <Link
                  href="/ppdb"
                  className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  Daftar Sekarang
                </Link>
              </div>
            </div>
          </div>
        ))}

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
      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Gambar Sekolah */}
            <div className="relative">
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
            </div>

            {/* Narasi Sekolah */}
            <div>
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
                href="/profil"
                className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-all transform hover:scale-105"
              >
                <span>Selengkapnya</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Berita Pilihan Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Berita Pilihan</h2>
            <p className="text-gray-600 text-lg">Informasi Terkini Seputar MTs Puncak Alai</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beritas.map((berita) => (
              <Link
                key={berita.id}
                href={`/berita/${berita.id}`}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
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
            ))}
          </div>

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
      </div>

      {/* Guru Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Tenaga <span className="text-green-600">Kependidikan</span>
            </h2>
            <p className="text-gray-600 text-lg">Guru Profesional dan Berpengalaman</p>
          </div>

          <div className="relative">
            {/* Left Arrow */}
            <button
              onClick={() => scrollGuru('left')}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-lg hover:bg-gray-50 p-3 rounded-full transition-all"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>

            {/* Guru Container */}
            <div
              ref={guruContainerRef}
              className="flex overflow-x-auto scroll-smooth gap-6 py-4 px-12 scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {gurus.map((guru) => (
                <div
                  key={guru.id}
                  className="flex-shrink-0 w-64 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative h-72 bg-gradient-to-br from-blue-100 to-blue-50">
                    {guru.foto ? (
                      <img
                        src={guru.foto}
                        alt={guru.namaLengkap}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <User className="w-24 h-24 text-blue-300" />
                      </div>
                    )}
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {guru.namaLengkap}
                    </h3>
                    <p className="text-sm text-green-600 font-medium">
                      {guru.mataPelajaran}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={() => scrollGuru('right')}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-lg hover:bg-gray-50 p-3 rounded-full transition-all"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/guru"
              className="inline-flex items-center space-x-2 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-semibold px-8 py-3 rounded-lg transition-all"
            >
              <span>Lihat Semua Guru</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Informasi PPDB Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 py-16">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Penerimaan Peserta Didik Baru</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Bergabunglah bersama kami untuk meraih masa depan yang gemilang dengan pendidikan islami berkualitas
          </p>
          <Link
            href="/ppdb"
            className="inline-block bg-white text-green-600 hover:bg-gray-100 font-bold px-10 py-4 rounded-lg transition-all transform hover:scale-105 shadow-xl"
          >
            Daftar Sekarang
          </Link>
        </div>
      </div>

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